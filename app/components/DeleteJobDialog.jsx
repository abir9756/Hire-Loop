
"use client"

import { useState } from "react"
import { Trash2Icon } from "lucide-react"
import { useRouter } from "next/navigation"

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
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import { Button } from "@/components/ui/button"
import { deleteJob } from "@/lib/actions/jobs"
import { toast } from "@/components/ui/toast"

export function DeleteJobDialog({ job }) {
    const [open, setOpen] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const router = useRouter()

    const handleDelete = async () => {
        setDeleting(true)

        try {
            await deleteJob(job._id)

            setOpen(false)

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
        <AlertDialog open={open} onOpenChange={setOpen}>

            <AlertDialogTrigger
                render={
                    <Button variant="destructive">
                        <Trash2Icon />
                    </Button>
                }
            />

            <AlertDialogContent size="sm">

                <AlertDialogHeader>

                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>

                    <AlertDialogTitle>
                        Delete job?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        This will permanently delete this job post and cannot be
                        undone.
                    </AlertDialogDescription>

                </AlertDialogHeader>

                <AlertDialogFooter>

                    <AlertDialogCancel variant="outline">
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
    )
}
