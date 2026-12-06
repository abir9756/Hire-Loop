"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MoreVertical, Pencil, Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { deleteJob } from "@/lib/actions/jobs"

export function JobActions({ job }) {
  const router = useRouter()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const isDemo = String(job._id ?? "").startsWith("demo-")

  const handleEdit = () => {
    toast.add({
      title: "Edit is not available yet",
      description: "Editing job posts will be added in a follow-up.",
      type: "info",
    })
  }

  const handleDelete = async () => {
    if (isDemo) {
      setConfirmOpen(false)
      toast.add({
        title: "Sample job post",
        description: "Demo job posts cannot be deleted.",
        type: "info",
      })
      return
    }

    setDeleting(true)

    try {
     const res =  await deleteJob(job._id)
     console.log(res)
      setConfirmOpen(false)

      toast.add({
        title: "Job deleted",
        description: "The job has been permanently deleted.",
        type: "success",
      })

      router.refresh()
    } catch (error) {
      toast.add({
        title: "Delete failed",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while deleting the job.",
        type: "error",
      })
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <div className="flex items-center justify-end gap-1.5">
        <Button
          type="button"
          onClick={handleEdit}
          className="h-8 gap-1.5 rounded-lg border border-[#5C53FE]/40 bg-[#5C53FE]/15 px-3 text-xs font-medium text-[#B9B5FF] hover:border-[#5C53FE]/70 hover:bg-[#5C53FE]/25 hover:text-white"
        >
          <Pencil className="size-3.5" aria-hidden />
          Update
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`More actions for ${job.title ?? "job"}`}
                className="text-white/50 hover:bg-white/10 hover:text-white"
              >
                <MoreVertical className="size-4" aria-hidden />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={handleEdit}>
              <Pencil className="size-4" aria-hidden />
              Edit job
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => setConfirmOpen(true)}
            >
              <Trash2Icon className="size-4" aria-hidden />
              Delete job
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
              <Trash2Icon />
            </AlertDialogMedia>

            <AlertDialogTitle>Delete job?</AlertDialogTitle>

            <AlertDialogDescription>
              This will permanently delete this job post and cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel variant="outline" disabled={deleting}>
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleDelete}
              variant="destructive"
              disabled={deleting}
            >
              {deleting ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
