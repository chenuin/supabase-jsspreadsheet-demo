import {useState, useEffect, useMemo} from 'react'
import {supabase} from '../supabase/supabase'
import type {Standards, FindingReports, FindingItems} from '../supabase/schema'
import {FindingItemsTypeMap} from '../supabase/enums'

type FindingReportItem = FindingReports & {
  finding_items: FindingItems[]
}

function FindingList({uuid}: {uuid: string}) {
  const [reportItem, setReportItem] = useState<FindingReportItem[]>([])

  useEffect(() => {
    fetchFindingReportItems()
  })

  async function fetchFindingReportItems() {
    const {data, status} = await supabase.schema(uuid)
      .from('finding_reports')
      .select(`
        *,
        finding_items (*)
      `)

    if (status == 200 && data) {
      setReportItem(data)
    }
  }

  const [standards, setStandards] = useState<Standards[]>([])
  const standardMap = useMemo(() => {
    return standards.reduce((carry: Record<number, string>, {id, name}: Standards): Record<number, string> => {
      carry[id] = name

      return carry
    }, {})
  }, [standards])

  useEffect(() => {
    fetchStandards()
  }, [])

  async function fetchStandards() {
    const {data, status} = await supabase.schema('project_setting')
      .from('standards')
      .select()

    if (status == 200 && data) {
      setStandards(data)
    }
  }

  return (
    <>
      <h3 className="title is-size-3">Finding Reports + Finding Items</h3>
      <p>API 資料已載入，共 {reportItem.length} 筆。</p>
      <table className="table is-bordered is-striped is-narrow is-hoverable">
        <thead>
          <tr>
            <th>ID</th>
            <th>查驗準則</th>
            <th>類別</th>
            <th>對應位置</th>
            <th>查驗員</th>
            <th>發現事項說明</th>
            <th>客戶回應</th>
            <th>主導查證員確認說明</th>
            <th>結案</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {
            reportItem.map(data => (
              <tr key={data.id}>
                <td>{data.id}</td>
                <th>{standardMap[data.standard]}</th>
                <th>{data.finding_items.length && FindingItemsTypeMap[data.finding_items[0].type]}</th>
                <th>
                  <div className="content">
                    <ul>
                      {
                        data.finding_items.map((sub) => (
                          <li key={sub.id}>{sub.location || '-'}</li>
                        ))
                      }
                    </ul>
                  </div>
                </th>
                <th>{data.finding_items.length && data.finding_items[0].auditor_name}</th>
                <th></th>
                <th></th>
                <th></th>
                <td></td>
                <td>
                  <div className="buttons">
                    <button className="button is-primary">編輯</button>
                    <button className="button is-danger">刪除</button>
                  </div>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </>
  )
}

export default FindingList
