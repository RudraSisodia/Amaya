import { createClient } from '@/lib/supabase-client'
import { createClient as createServerClient } from '@/lib/supabase-server'

// Client-side database operations
export const db = {
  // Example: Get all properties
  async getProperties() {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Example: Get property by ID
  async getProperty(id: string) {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // Example: Create new property
  async createProperty(property: any) {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('properties')
      .insert(property)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Example: Update property
  async updateProperty(id: string, updates: any) {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('properties')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Example: Delete property
  async deleteProperty(id: string) {
    const supabase = createClient()
    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// Server-side database operations
export const serverDb = {
  // Example: Get all properties (server-side)
  async getProperties() {
    const supabase = createServerClient()
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Example: Get property by ID (server-side)
  async getProperty(id: string) {
    const supabase = createServerClient()
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  }
}
