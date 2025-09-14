import CallScreen from "@/components/call-screen";
import Home from "@/components/home";
import { Input } from "@/components/ui/input";

import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [room, setRoom] = useState("");
  const [name, setName] = useState("");
  return (
    <div
      className="
    "
    >
      {/* <Home /> */}
      <Input
        type="text"
        placeholder="Room"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {/* <Link href="/call-screen">Call Screen</Link> */}

      <Link href={`/room?room=${room}&name=${name}`}>Join a Room</Link>
    </div>
  );
}
