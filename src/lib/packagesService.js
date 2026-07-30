import { supabase } from './supabase'

/** Fetch all 3 packages */
export async function fetchPackages() {
  const { data, error } = await supabase
    .from('packages')
    .select('*')
    .order('display_order', { ascending: true })
  if (error) throw new Error(error.message)
  return data
}

/** Update a single package row by id */
export async function updatePackage(id, payload) {
  const { data, error } = await supabase
    .from('packages')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}
