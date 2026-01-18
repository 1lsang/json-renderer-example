// app/page.tsx
"use client";

import {
  ActionProvider,
  DataProvider,
  Renderer,
  useUIStream,
  VisibilityProvider,
} from "@json-render/react";
import { Example } from "@/components/example";
import { PromptForm } from "@/components/prompt-form";
import { registry } from "@/components/registry";

export default function Page() {
  const {
    tree,
    isStreaming: isLoading,
    send,
  } = useUIStream({
    api: "/api/generate",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    send(formData.get("prompt") as string);
  };

  return (
    <DataProvider initialData={{}}>
      <VisibilityProvider>
        <ActionProvider
          handlers={{
            submit: (params) => console.log("Submit:", params),
            navigate: (params) => console.log("Navigate:", params),
          }}
        >
          <div className="mx-auto flex min-h-screen w-full min-w-0 max-w-5xl flex-col gap-4 p-4 pt-2">
            <Example
              containerClassName="mx-0 w-full flex-1"
              title="Generated UI"
            >
              <Renderer registry={registry} tree={tree} />
            </Example>
            <form onSubmit={handleSubmit}>
              <PromptForm
                isLoading={isLoading}
                name="prompt"
                placeholder="Describe what you want..."
              />
            </form>
          </div>
        </ActionProvider>
      </VisibilityProvider>
    </DataProvider>
  );
}
