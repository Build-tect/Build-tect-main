import { supabase } from './supabase'

/** Fetch all packages ordered by display_order */
export async function fetchPackages() {
  const { data, error } = await supabase
    .from('packages')
    .select('*')
    .order('display_order', { ascending: true })
  if (error) throw new Error(error.message)
  return data || []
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

/** Upsert a package by name (creates if missing, updates if exists) */
export async function upsertPackage(payload) {
  const { data, error } = await supabase
    .from('packages')
    .upsert([payload], { onConflict: 'name' })
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

// ── Comparison table rows ────────────────────────────────────────────────────

/** Fetch all comparison table rows ordered by category + sort_order */
export async function fetchComparisonRows() {
  const { data, error } = await supabase
    .from('package_comparison')
    .select('*')
    .order('category_order', { ascending: true })
    .order('sort_order',     { ascending: true })
  if (error) throw new Error(error.message)
  return data || []
}

/** Upsert a single comparison row */
export async function upsertComparisonRow(payload) {
  const { data, error } = await supabase
    .from('package_comparison')
    .upsert([payload], { onConflict: 'id' })
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

/** Delete a comparison row by id */
export async function deleteComparisonRow(id) {
  const { error } = await supabase
    .from('package_comparison')
    .delete()
    .eq('id', id)
  if (error) throw new Error(error.message)
}
