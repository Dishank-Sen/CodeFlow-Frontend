import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SettingsData } from "../types";

interface AccountSettingsProps {
  settings: SettingsData;
}

export default function AccountSettings({ settings }: AccountSettingsProps) {
  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Account</CardTitle>
          <p className="text-gray-400 text-sm mt-2">
            Manage your account information
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Username */}
          <div>
            <label className="text-gray-300 font-medium block mb-2">
              Username
            </label>
            <input
              type="text"
              value={settings.userName}
              disabled
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-400 disabled:opacity-60"
            />
            <p className="text-gray-500 text-sm mt-2">
              Your username cannot be changed
            </p>
          </div>

          {/* Email */}
          <div className="border-t border-gray-700 pt-6">
            <label className="text-gray-300 font-medium block mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={settings.email}
              disabled
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-400 disabled:opacity-60"
            />
            <p className="text-gray-500 text-sm mt-2">
              Contact support to change your email
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
