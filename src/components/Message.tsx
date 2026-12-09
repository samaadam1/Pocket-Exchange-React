interface MessageProps {
    message: string;
    statusIsLoading: boolean;
}

export function Message({ message, statusIsLoading }: MessageProps) {
    if (!statusIsLoading && !message) {
        return null;
    }
    return (
        <output id="message" className={statusIsLoading ? "loading" : undefined}>
            {statusIsLoading ? "Loading rates..." : message}
        </output>
    );
}
