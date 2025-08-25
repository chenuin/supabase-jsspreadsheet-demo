import {useState, useEffect, useMemo} from 'react'
import {supabase} from '../supabase/supabase'
import type {Standards, FindingReports} from '../supabase/schema'

function ReportList({uuid}: {uuid: string}) {
  const [standards, setStandards] = useState<Standards[]>([])
  const [reports, setReports] = useState<FindingReports[]>([])

  useEffect(() => {
    fetchStandards()
    fetchProjects(uuid)
  }, [uuid])

  async function fetchStandards() {
    const {data, status} = await supabase.schema('project_setting')
      .from('standards')
      .select()

    if (status == 200 && data) {
      setStandards(data)
    }
  }

  async function fetchProjects(uuid: string) {
    const {data, status} = await supabase.schema(uuid).from('finding_reports').select()

    if (status == 200 && data) {
      setReports(data)
    }
  }

  const standardMap = useMemo(() => {
    return standards.reduce((carry: Record<number, string>, {id, name}: Standards): Record<number, string> => {
      carry[id] = name

      return carry
    }, {})
  }, [standards])

  return (
    <>
      <h2 className="title is-size-2">Reports</h2>
      <p>API 資料已載入，共 {reports.length} 筆。</p>
      <table className="table is-bordered is-striped is-narrow is-hoverable">
        <thead>
          <tr>
            <th>ID</th>
            <th>Date Interval</th>
            <th>Customer Name</th>
            <th>standards</th>
          </tr>
        </thead>
        <tbody>
          {
            reports.map(data => (
              <tr key={data.id}>
                <td>{data.id}</td>
                <th>{data.date_interval}</th>
                <td>{data.customer_name}</td>
                <td>{standardMap[data.standard]}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </>
  )
}

export default ReportList
