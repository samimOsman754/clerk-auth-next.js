

import React from 'react'
import { checkRole } from '../../../utills/roles'
import { redirect } from 'next/navigation'


const ModeratorPage = async () => {
    const isModerator = await checkRole('moderator')
    if (!isModerator) {
        redirect('/')
    }
  return (
    <div>ModeratorPage</div>
  )
}

export default ModeratorPage