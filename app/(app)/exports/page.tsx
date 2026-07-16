"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table";
import { toast } from "sonner";
import { ArrowUpDown, Download, Loader2, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchCullableProjects } from "@/lib/services/catalog-service";
import { createExportJob } from "@/features/exports/services/exports-service";
import { getExportJobs } from "@/lib/mock/exports";
import { getProjectById } from "@/lib/mock/projects";
import { formatNumber, formatRelativeTime } from "@/lib/format";
import type { ExportJob } from "@/lib/types";

const STATUS_STYLE: Record<ExportJob["status"], string> = {
  queued: "bg-muted text-muted-foreground",
  processing: "bg-info/10 text-info",
  completed: "bg-success/10 text-success",
  failed: "bg-destructive/10 text-destructive",
};

const columnHelper = createColumnHelper<ExportJob>();

export default function ExportsPage() {
  const [jobs, setJobs] = useState<ExportJob[]>(() => getExportJobs());
  const [sorting, setSorting] = useState<SortingState>([{ id: "createdAt", desc: true }]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [projectId, setProjectId] = useState("");
  const [format, setFormat] = useState<ExportJob["format"]>("JPEG");
  const [creating, setCreating] = useState(false);

  const { data: projects } = useQuery({ queryKey: ["catalog", "projects"], queryFn: fetchCullableProjects });

  useEffect(() => {
    const interval = setInterval(() => {
      setJobs((prev) =>
        prev.map((job) =>
          job.status === "processing"
            ? job.progress >= 100
              ? { ...job, status: "completed", progress: 100 }
              : { ...job, progress: Math.min(100, job.progress + 8) }
            : job,
        ),
      );
    }, 700);
    return () => clearInterval(interval);
  }, []);

  async function handleCreate() {
    if (!projectId) return;
    setCreating(true);
    const job = await createExportJob(projectId, format);
    setJobs((prev) => [job, ...prev]);
    setCreating(false);
    setDialogOpen(false);
    setProjectId("");
    toast.success("Export started", { description: `${formatNumber(job.imageCount)} images queued` });
  }

  const columns = useMemo(
    () => [
      columnHelper.accessor((row) => getProjectById(row.projectId)?.name ?? "Unknown", {
        id: "project",
        header: "Project",
        cell: (info) => <span className="font-medium text-foreground">{info.getValue()}</span>,
      }),
      columnHelper.accessor("format", { header: "Format" }),
      columnHelper.accessor("imageCount", {
        header: "Images",
        cell: (info) => formatNumber(info.getValue()),
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => {
          const job = info.row.original;
          return (
            <div className="flex items-center gap-2">
              <Badge className={STATUS_STYLE[job.status]}>{job.status}</Badge>
              {job.status === "processing" && <Progress value={job.progress} className="h-1 w-16" />}
            </div>
          );
        },
      }),
      columnHelper.accessor("createdAt", {
        header: "Created",
        cell: (info) => formatRelativeTime(info.getValue()),
      }),
    ],
    [],
  );

  const table = useReactTable({
    data: jobs,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5">
      <PageHeader
        eyebrow="Exports"
        title="Export queue"
        description="Track batch exports and download finished sets."
        actions={
          <Button className="glow-ring" onClick={() => setDialogOpen(true)}>
            <Plus data-icon="inline-start" />
            New export
          </Button>
        }
      />

      <div className="surface-card overflow-hidden rounded-2xl">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : (
                      <button
                        className="flex items-center gap-1 disabled:pointer-events-none"
                        disabled={!header.column.getCanSort()}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanSort() && <ArrowUpDown className="size-3 text-muted-foreground" />}
                      </button>
                    )}
                  </TableHead>
                ))}
                <TableHead />
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
                <TableCell className="text-right">
                  {row.original.status === "completed" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toast.success("Downloading export", { description: row.original.id })}
                    >
                      <Download data-icon="inline-start" />
                      Download
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>New export</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <Select value={projectId} onValueChange={(v) => v && setProjectId(v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent>
                {projects?.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={format} onValueChange={(v) => v && setFormat(v as ExportJob["format"])}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="JPEG">JPEG</SelectItem>
                <SelectItem value="TIFF">TIFF</SelectItem>
                <SelectItem value="PNG">PNG</SelectItem>
              </SelectContent>
            </Select>
            <Button className="glow-ring" disabled={!projectId || creating} onClick={handleCreate}>
              {creating && <Loader2 className="size-4 animate-spin" />}
              Start export
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
