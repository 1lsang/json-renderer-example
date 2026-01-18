import { ArrowUp02Icon, Loading02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Field, FieldLabel } from "./ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "./ui/input-group";

export function PromptForm({
  className,
  isLoading,
  ...props
}: React.HTMLProps<HTMLTextAreaElement> & { isLoading?: boolean }) {
  return (
    <Field className={className}>
      <FieldLabel className="sr-only" htmlFor="prompt">
        Prompt
      </FieldLabel>
      <InputGroup>
        <InputGroupTextarea id="prompt" {...props} />
        <InputGroupAddon align="block-end">
          {/* <InputGroupButton
              className="ml-auto rounded-4xl"
              onClick={() => setDictateEnabled(!dictateEnabled)}
              size="icon-sm"
              variant="ghost"
            >
              <HugeiconsIcon icon={AudioWave01Icon} />
            </InputGroupButton> */}

          <InputGroupButton
            className="ml-auto rounded-4xl"
            disabled={isLoading}
            size="icon-sm"
            type="submit"
            variant="default"
          >
            {isLoading ? (
              <HugeiconsIcon
                className="size-4 animate-spin"
                icon={Loading02Icon}
              />
            ) : (
              <HugeiconsIcon icon={ArrowUp02Icon} />
            )}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
