import { clerkClient } from '@clerk/nextjs/server'
import React from 'react'
import { removeRole, setRole } from './_action';



const AdminPage = async () => {
   const client = await clerkClient();
   const users = (await client.users.getUserList()).data;
  console.log(users);
  return (
    <div className="overflow-x-auto p-8">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow">
        <thead>
          <tr className="bg-gray-100 text-gray-700 text-left">
            <th className="py-3 px-4 border-b">Name</th>
            <th className="py-3 px-4 border-b">Email</th>
            <th className="py-3 px-4 border-b">Role</th>
            <th className="py-3 px-4 border-b text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="py-3 px-4 border-b font-medium text-gray-700">{user.firstName || 'N/A'} {user.lastName}</td>
              <td className="py-3 px-4 border-b text-gray-600">
                {user.emailAddresses.find((email) => email.id === user.primaryEmailAddressId)?.emailAddress}
              </td>
              <td className="py-3 px-4 border-b">
                <span className="text-blue-600 font-semibold">{user.publicMetadata.role as string || 'No Role'}</span>
              </td>
              <td className="py-3 px-4 border-b">
                <div className="flex gap-2 flex-wrap justify-center">
                  <form action={setRole}>
                    <input type="hidden" value={user.id} name="id" />
                    <input type="hidden" value="admin" name="role" />
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white rounded-md px-3 py-1 text-sm font-bold transition-colors">Make Admin</button>
                  </form>
                  <form action={setRole}>
                    <input type="hidden" value={user.id} name="id" />
                    <input type="hidden" value="moderator" name="role" />
                    <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-md px-3 py-1 text-sm font-bold transition-colors">Make Moderator</button>
                  </form>
                  <form action={removeRole}>
                    <input type="hidden" value={user.id} name="id" />
                    <button type="submit" className="bg-red-500 hover:bg-red-600 text-white rounded-md px-3 py-1 text-sm font-bold transition-colors">Remove Role</button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminPage