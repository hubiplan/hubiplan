import { useActiveOrg } from '../../org/OrgContext.tsx'
import { MusicLayout } from './MusicLayout.tsx'
import { NoAccessPage } from '../NoticePages.tsx'
import { MusicRoute } from './MusicRoute.tsx'
import { PERM } from '../../api/orgs.ts'

export function MusicPage() {
  const org = useActiveOrg()
  if (!org.modules.includes('music') || !org.permissions.includes(PERM.musicView))
    return <NoAccessPage reason="right" />
  return (
    <MusicLayout>
      <MusicRoute />
    </MusicLayout>
  )
}
