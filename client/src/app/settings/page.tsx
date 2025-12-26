"use client";

import React, { useState } from "react";
import Header from "@/app/(components)/Header";

type UserSetting = {
  label: string;
  value: string | boolean;
  type: "text" | "toggle";
};

const mockSettings: UserSetting[] = [
  { label: "Username", value: "john_doe", type: "text" },
  { label: "Email", value: "john.doe@example.com", type: "text" },
  { label: "Notification", value: true, type: "toggle" },
  { label: "Dark Mode", value: false, type: "toggle" },
  { label: "Language", value: "English", type: "text" },
];

const Settings = () => {
  const [userSettings, setUserSettings] = useState<UserSetting[]>(mockSettings);

  const handleToggleChange = (index: number) => {
    const settingsCopy = [...userSettings];
    settingsCopy[index].value = !(settingsCopy[index].value as boolean);
    setUserSettings(settingsCopy);
  };

  return (
    <div className="w-full">
      <Header name="User Settings" />

      <div className="mt-5 overflow-x-auto rounded-lg border border-border bg-background shadow-md">
        <table className="min-w-full">
          <thead className="bg-muted text-foreground">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold uppercase text-muted-foreground">
                Setting
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold uppercase text-muted-foreground">
                Value
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {userSettings.map((setting, index) => (
              <tr
                key={setting.label}
                className="transition-colors hover:bg-accent/30"
              >
                <td className="px-4 py-2 text-foreground">{setting.label}</td>

                <td className="px-4 py-2">
                  {setting.type === "toggle" ? (
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={setting.value as boolean}
                        onChange={() => handleToggleChange(index)}
                      />

                      <div
                        className={[
                          // track
                          "h-6 w-11 rounded-full border border-border bg-muted",
                          "transition",
                          // focus ring
                          "peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30",
                          // checked track color
                          "peer-checked:bg-primary",
                          // thumb (after)
                          "after:content-[''] after:absolute after:left-0.5 after:top-0.5",
                          "after:h-5 after:w-5 after:rounded-full after:border after:border-border",
                          "after:bg-background after:transition-all",
                          "peer-checked:after:translate-x-full",
                        ].join(" ")}
                      />
                    </label>
                  ) : (
                    <input
                      type="text"
                      className={[
                        "w-full rounded-lg border border-border bg-background px-4 py-2",
                        "text-foreground placeholder:text-muted-foreground",
                        "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary",
                      ].join(" ")}
                      value={setting.value as string}
                      onChange={(e) => {
                        const settingsCopy = [...userSettings];
                        settingsCopy[index].value = e.target.value;
                        setUserSettings(settingsCopy);
                      }}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Settings;
