export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      properties: {
        Row: {
          id: string
          title: string
          description: string | null
          property_type: string
          bedrooms: number | null
          bathrooms: number | null
          area_sqft: number | null
          price_aed: number
          price_per_sqft: number | null
          location_name: string
          latitude: number | null
          longitude: number | null
          developer: string | null
          year_built: number | null
          amenities: string[] | null
          images: string[] | null
          verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          property_type: string
          bedrooms?: number | null
          bathrooms?: number | null
          area_sqft?: number | null
          price_aed: number
          price_per_sqft?: number | null
          location_name: string
          latitude?: number | null
          longitude?: number | null
          developer?: string | null
          year_built?: number | null
          amenities?: string[] | null
          images?: string[] | null
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          property_type?: string
          bedrooms?: number | null
          bathrooms?: number | null
          area_sqft?: number | null
          price_aed?: number
          price_per_sqft?: number | null
          location_name?: string
          latitude?: number | null
          longitude?: number | null
          developer?: string | null
          year_built?: number | null
          amenities?: string[] | null
          images?: string[] | null
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      search_analytics: {
        Row: {
          id: string
          location_name: string
          latitude: number | null
          longitude: number | null
          search_count: number
          date: string
          property_type: string | null
          price_range_min: number | null
          price_range_max: number | null
          created_at: string
        }
        Insert: {
          id?: string
          location_name: string
          latitude?: number | null
          longitude?: number | null
          search_count?: number
          date?: string
          property_type?: string | null
          price_range_min?: number | null
          price_range_max?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          location_name?: string
          latitude?: number | null
          longitude?: number | null
          search_count?: number
          date?: string
          property_type?: string | null
          price_range_min?: number | null
          price_range_max?: number | null
          created_at?: string
        }
      }
      construction_projects: {
        Row: {
          id: string
          project_name: string
          developer: string
          location_name: string
          latitude: number
          longitude: number
          property_types: string[] | null
          units_count: number | null
          completion_date: string | null
          status: string
          starting_price_aed: number | null
          description: string | null
          images: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_name: string
          developer: string
          location_name: string
          latitude: number
          longitude: number
          property_types?: string[] | null
          units_count?: number | null
          completion_date?: string | null
          status?: string
          starting_price_aed?: number | null
          description?: string | null
          images?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_name?: string
          developer?: string
          location_name?: string
          latitude?: number
          longitude?: number
          property_types?: string[] | null
          units_count?: number | null
          completion_date?: string | null
          status?: string
          starting_price_aed?: number | null
          description?: string | null
          images?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      market_trends: {
        Row: {
          id: string
          location_name: string
          property_type: string
          date: string
          avg_price: number | null
          avg_price_per_sqft: number | null
          median_price: number | null
          listing_count: number | null
          rental_yield_pct: number | null
          created_at: string
        }
        Insert: {
          id?: string
          location_name: string
          property_type: string
          date: string
          avg_price?: number | null
          avg_price_per_sqft?: number | null
          median_price?: number | null
          listing_count?: number | null
          rental_yield_pct?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          location_name?: string
          property_type?: string
          date?: string
          avg_price?: number | null
          avg_price_per_sqft?: number | null
          median_price?: number | null
          listing_count?: number | null
          rental_yield_pct?: number | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
