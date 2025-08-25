import {FindingItemsTypeMap} from './enums'

export type Projects = {
  created_at: string
  declaration_unit: string | null
  default_user_id: number
  deleted_at: string | null
  end_date: string
  entity_id: number
  flow: number
  function_info: string | null
  guest_jwt_token: string | null
  historical_info: string | null
  id: number
  is_deleted: boolean
  product_id: number
  project_name: string | null
  serial_number: string | null
  stage_id: number | null
  start_date: string
  status: number
  updated_at: string,
  uuid: string
  year: number
}

export type Standards = {
  id: number
  name: string
}

export type FindingReports = {
  boundary_id: number
  created_at: string
  customer_name: string
  customer_sn: string
  date_interval: string
  deleted_at: string | null
  id: number
  project_id: number
  standard: number
  standard_desc: string | null
  standards: {
    standard: number[]
    standard_desc: string
  }
  target: number
  target_desc: string | null
  targets: {
    target: number
    target_desc: string
  }
  updated_at: string
}

export type FindingItems = {
  auditor_name: string
  closed_at: string | null
  confirmation_desc: string | null
  confirmation_desc_at: string | null
  count: number | null
  created_at: string
  deleted_at: string | null
  finding_report_id: number
  id: number
  is_closed: boolean
  item_desc: string
  item_desc_at: string
  location: string
  response: string | null
  responsed_at: string | null
  section: number
  standard_id: number
  type: keyof typeof FindingItemsTypeMap
  updated_at: string
}