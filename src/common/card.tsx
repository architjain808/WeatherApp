import "./card.css"

export default function Card({ className, children }: any) {
    return (
        <div className={"cardContainer" + " " + className}>
            {children}
        </div>
    )
}