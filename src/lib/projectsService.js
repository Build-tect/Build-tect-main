import { supabase } from './supabase'

/** Upload a single file to a bucket. Returns public URL. */
async function uploadFile(bucket, file, folder = '') {
  const ext = file.name.split('.').pop()
  const path = `${folder}${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const { error } = await supabase.storage.from(bucket).upload(path, file)
  if (error) throw new Error(`Upload failed: ${error.message}`)
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}

/** Upload multiple image files. Returns array of public URLs. */
export async function uploadProjectImages(files) {
  const results = await Promise.all(
    Array.from(files).map(f => uploadFile('project-images', f))
  )
  return results
}

/** Upload a single PDF file. Returns public URL. */
export async function uploadProjectPdf(file) {
  return uploadFile('project-pdfs', file)
}

/** Fetch all projects ordered by created_at desc */
export async function fetchProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data || []
}

/** Insert a new project row */
export async function createProject(payload) {
  const { data, error } = await supabase
    .from('projects')
    .insert([payload])
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

/** Update an existing project row by id */
export async function updateProject(id, payload) {
  const { data, error } = await supabase
    .from('projects')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

/** Delete a project row by id. Also attempts to remove stored files. */
export async function deleteProject(id, imageUrls = [], pdfUrl = '') {
  // Best-effort file deletion (ignore errors)
  const removeFromBucket = async (bucket, url) => {
    try {
      // Extract path after bucket name in URL
      const marker = `/object/public/${bucket}/`
      const idx = url.indexOf(marker)
      if (idx !== -1) {
        const path = url.slice(idx + marker.length)
        await supabase.storage.from(bucket).remove([path])
      }
    } catch (_) {}
  }

  await Promise.all(imageUrls.map(u => removeFromBucket('project-images', u)))
  if (pdfUrl) await removeFromBucket('project-pdfs', pdfUrl)

  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
