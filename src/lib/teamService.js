import { supabase } from './supabase'

const BUCKET = 'team-images'

/** Extract storage path from a public Supabase URL */
function pathFromUrl(url) {
  const marker = `/object/public/${BUCKET}/`
  const idx = url.indexOf(marker)
  if (idx === -1) return null
  return decodeURIComponent(url.slice(idx + marker.length))
}

/** Best-effort delete a file from the team-images bucket */
async function removeStorageFile(url) {
  if (!url) return
  try {
    const path = pathFromUrl(url)
    if (path) await supabase.storage.from(BUCKET).remove([path])
  } catch (_) {}
}

/** Upload a photo to team-images bucket. Returns public URL. */
export async function uploadTeamPhoto(file) {
  const ext = file.name.split('.').pop()
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, file)
  if (error) throw new Error(`Upload failed: ${error.message}`)
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
  return data.publicUrl
}

/** Fetch all team members ordered by display_order */
export async function fetchTeamMembers() {
  const { data, error } = await supabase
    .from('team_members')
    .select('*')
    .order('display_order', { ascending: true })
  if (error) throw new Error(error.message)
  return data || []
}

/** Update a team member. If oldImageUrl differs from new image, deletes old file. */
export async function updateTeamMember(id, payload, oldImageUrl = '') {
  // If image was replaced and old one was a Supabase-hosted URL, delete it
  if (oldImageUrl && payload.image && oldImageUrl !== payload.image) {
    await removeStorageFile(oldImageUrl)
  }
  const { data, error } = await supabase
    .from('team_members')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

/** Create a new team member */
export async function createTeamMember(payload) {
  const { data, error } = await supabase
    .from('team_members')
    .insert([payload])
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

/** Delete a team member row and their storage image */
export async function deleteTeamMember(id, imageUrl = '') {
  await removeStorageFile(imageUrl)
  const { error } = await supabase.from('team_members').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
