import {useState, useEffect} from 'react'
import type {Projects} from '../supabase/schema.ts'
import {supabase} from '../supabase/supabase.ts'
import FindingList from '../components/FindingList.tsx'

function ProjectList() {
  const [projects, setProjects] = useState<Projects[]>([])
  const [uuid, setUuid] = useState<string>()

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    const {data, status} = await supabase.schema('project_setting').from('projects').select()

    if (status == 200 && data) {
      setProjects(data)
    }
  }

  return (
    <>
      <h2 className="title is-size-2">Projects</h2>
      <p>API 資料已載入，共 {projects.length} 筆。</p>
      <table className="table is-bordered is-striped is-narrow is-hoverable">
        <thead>
          <tr>
            <th>ID</th>
            <th>Start Date</th>
            <th>UUID</th>
          </tr>
        </thead>
        <tbody>
          {
            projects.map(data => (
              <tr key={data.id}>
                <td>{data.id}</td>
                <td>{data.start_date}</td>                
                <td>
                  <button
                    onClick={() => setUuid(data.uuid)}
                    className="button is-ghost">
                    {data.uuid}
                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
      {
        uuid && (
          <FindingList
            uuid={uuid}
          />
        )
      }
    </>
  )
}

export default ProjectList
