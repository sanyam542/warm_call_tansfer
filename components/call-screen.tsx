"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";

export default function CallScreen() {
  const [transferOpen, setTransferOpen] = useState(false);
  const [playTTS, setPlayTTS] = useState(false);

  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* Left side: Video/Audio call area */}
      <div className="flex flex-col flex-1 items-center justify-center bg-black text-white">
        <div className="w-3/4 h-2/3 bg-gray-800 rounded-xl flex items-center justify-center">
          {/* Replace with LiveKit video component */}
          <span className="text-lg">[Caller & Agent A Video/Audio]</span>
        </div>

        {/* Call controls */}
        <div className="mt-6 flex gap-4">
          <Button variant="secondary">Mute</Button>
          <Button variant="secondary">Hold</Button>
          <Button onClick={() => setTransferOpen(true)}>Transfer</Button>
          <Button variant="destructive">End Call</Button>
        </div>
      </div>

      {/* Right side: Transcript + Call Info */}
      <Card className="w-96 m-6 shadow-md">
        <CardHeader>
          <CardTitle>Call Transcript</CardTitle>
        </CardHeader>
        <CardContent className="h-[70vh] overflow-y-auto space-y-2">
          {/* Example transcript messages */}
          <p>
            <b>Caller:</b> Hi, I need help with my billing.
          </p>
          <p>
            <b>Agent A:</b> Sure, let me check that for you.
          </p>
          <p>
            <b>Caller:</b> I was charged twice this month...
          </p>
        </CardContent>
      </Card>

      {/* Transfer Modal */}
      <Dialog open={transferOpen} onOpenChange={setTransferOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Warm Transfer</DialogTitle>
          </DialogHeader>

          {/* Select Agent B */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Select Agent B</label>
            <Input placeholder="Search agent name or ID..." />
          </div>

          {/* Summary preview */}
          <div className="mt-4 space-y-2">
            <label className="text-sm font-medium">Call Summary</label>
            <Textarea
              placeholder="Generated summary will appear here..."
              className="h-28"
            />
          </div>

          {/* TTS Option */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm">Play summary to Agent B via TTS</span>
            <Switch checked={playTTS} onCheckedChange={setPlayTTS} />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="outline" onClick={() => setTransferOpen(false)}>
              Cancel
            </Button>
            <Button>Confirm Transfer</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
