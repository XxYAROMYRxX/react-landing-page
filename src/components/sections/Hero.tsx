import { Container } from "../shared/Container"

export const Hero = () => {
    return (
        <section className="relative pt-32 lg:pt-36">
            {" "}
            <Container className="flex flex-col lg:flex-row gap-10 lg:gap-12">
                <div className="absolute w-full lg:w-1/2 inset-y-0 lg:right-0">
                    <span 
                        className="absolute -left-6 md:left-4 top-24 lg:top-28 w-24 h-24 rotate-90
                        skew-x-12 rounded-3xl bg-linear-to-r from-blue-600 to-violet-600">

                    </span>
                </div>
            </Container>
        </section>
    )
}