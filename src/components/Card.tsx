interface CardProps {
    title: string;
    children: React.ReactNode;
}

export function Card({ title, children }: CardProps) {
    return (
        <>
            <div className="header">
                <h1>{title}</h1>
            </div>
            <hr />
            <main className="main">
                {children}
            </main>
        </>
    );
}