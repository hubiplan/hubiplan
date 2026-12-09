import { useActiveOrg } from '../../org/OrgContext.tsx'
import { MusicLayout } from './MusicLayout.tsx'
import { NoAccessPage } from '../NoticePages.tsx'
import { MusicRoute } from './MusicRoute.tsx'
import { musicOrPerformancesOn } from './access.ts'

export function MusicPage() {
  const org = useActiveOrg()
  if (!musicOrPerformancesOn(org)) return <NoAccessPage reason="right" />
  return (
    <MusicLayout>
      <MusicRoute />
    </MusicLayout>
  )
}
