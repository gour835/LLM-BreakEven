import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getReport } from "@/app/actions/action";
import { CostReportView } from "@/components/CostReportview";

export default function Page({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense fallback={<p>Loading report...</p>}>
            <ReportContent params={params} />
        </Suspense>
    );
}

async function ReportContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const { id } = await params;
    const result = await getReport(id, 'reports');

    if (!result.success) {
        notFound();
    }

    return <CostReportView id={id} report={result.report} showShareButton={result.showShareButton} />;
}