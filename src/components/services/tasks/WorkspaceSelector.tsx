"use client";

import { Check, ChevronsUpDown, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Workspace } from "@/actions/workspaces";

interface WorkspaceSelectorProps {
  workspaces: Workspace[];
  selectedWorkspace: Workspace | null;
  onSelectWorkspace: (workspace: Workspace) => void;
}

export function WorkspaceSelector({
  workspaces,
  selectedWorkspace,
  onSelectWorkspace,
}: WorkspaceSelectorProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full sm:w-[300px] justify-between"
        >
          <div className="flex items-center gap-2 truncate">
            <Users className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {selectedWorkspace ? selectedWorkspace.name : "Selecione um workspace"}
            </span>
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Buscar workspace..." />
          <CommandEmpty>Nenhum workspace encontrado.</CommandEmpty>
          <CommandGroup>
            {workspaces.map((workspace) => (
              <CommandItem
                key={workspace.id}
                value={workspace.name}
                onSelect={() => {
                  onSelectWorkspace(workspace);
                  setOpen(false);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    selectedWorkspace?.id === workspace.id ? "opacity-100" : "opacity-0"
                  )}
                />
                <div className="flex flex-col gap-1">
                  <span className="font-medium">{workspace.name}</span>
                  {workspace.description && (
                    <span className="text-xs text-muted-foreground truncate">
                      {workspace.description}
                    </span>
                  )}
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

