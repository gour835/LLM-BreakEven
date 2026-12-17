import { Suspense } from "react";
import Reports from "@/components/Reports";

export default function Page({
    params
}: {
    params: Promise<{ id: string }>
}) {
    return (
        <Suspense fallback={<p>Loading report...</p>}>
            <ReportContent params={params} />
        </Suspense>
    );
}

async function ReportContent({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;

    return <Reports id={id} />;
}
