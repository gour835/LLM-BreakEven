import IntakeSetup from "@/components/IntakeSetup";
import { Suspense } from "react";

export default function Page(props: {
    params: Promise<{ id: string }>
}) {
    return (
        <Suspense fallback={<div>Loading intake form...</div>}>
            <IntakePage params={props.params} />
        </Suspense>
    );
}

async function IntakePage({params}: {params: Promise<{ id: string }>}) {
    const { id } = await params;

    return (
        <IntakeSetup id={id} />
    );
}


