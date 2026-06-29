import { getServerSession } from "next-auth/next";

export default async function(){
  const session = await getServerSession();
  return <div>
    {JSON.stringify(session)}
    </div>
}