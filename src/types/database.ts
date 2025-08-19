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
      boundaries: {
        Row: {
          id: string
          user_id: string
          scenario: string
          quick_take: string
          soft_response: Json
          medium_response: Json
          firm_response: Json
          image_prompts: Json
          images: Json | null
          reformed_doormat_note: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          scenario: string
          quick_take: string
          soft_response: Json
          medium_response: Json
          firm_response: Json
          image_prompts: Json
          images?: Json | null
          reformed_doormat_note: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          scenario?: string
          quick_take?: string
          soft_response?: Json
          medium_response?: Json
          firm_response?: Json
          image_prompts?: Json
          images?: Json | null
          reformed_doormat_note?: string
          created_at?: string
        }
      }
      favorites: {
        Row: {
          id: string
          user_id: string
          boundary_id: string
          response_type: 'soft' | 'medium' | 'firm'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          boundary_id: string
          response_type: 'soft' | 'medium' | 'firm'
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          boundary_id?: string
          response_type?: 'soft' | 'medium' | 'firm'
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