import { supabase } from './supabase'

/** Upload a blog cover image. Returns public URL. */
export async function uploadBlogImage(file) {
  const ext = file.name.split('.').pop()
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const { error } = await supabase.storage.from('blog-images').upload(path, file)
  if (error) throw new Error(`Image upload failed: ${error.message}`)
  const { data } = supabase.storage.from('blog-images').getPublicUrl(path)
  return data.publicUrl
}

/** Fetch all blog posts ordered by date desc */
export async function fetchBlogs() {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('date', { ascending: false })
  if (error) throw new Error(error.message)
  return data
}

/** Insert a new blog post */
export async function createBlog(payload) {
  const { data, error } = await supabase
    .from('blogs')
    .insert([payload])
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

/** Update an existing blog post by id */
export async function updateBlog(id, payload) {
  const { data, error } = await supabase
    .from('blogs')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

/** Delete a blog post by id. Also removes cover image from storage. */
export async function deleteBlog(id, coverImageUrl = '') {
  if (coverImageUrl) {
    try {
      const marker = '/object/public/blog-images/'
      const idx = coverImageUrl.indexOf(marker)
      if (idx !== -1) {
        const path = coverImageUrl.slice(idx + marker.length)
        await supabase.storage.from('blog-images').remove([path])
      }
    } catch (_) {}
  }
  const { error } = await supabase.from('blogs').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
