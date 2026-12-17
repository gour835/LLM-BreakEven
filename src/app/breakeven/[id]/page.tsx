import IntakeSetup from "@/components/IntakeSetup";
import { Suspense } from "react";
type Params = {
    id: string
}

export default function Page(props: {
    params: Promise<Params>
}) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <IntakePage params={props.params} />
        </Suspense>
    );
}

async function IntakePage({params}: {params: Promise<Params>}) {
    const { id } = await params;

    return (
        <IntakeSetup id={id} />
    );
}


