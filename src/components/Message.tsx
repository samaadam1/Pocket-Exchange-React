interface MessageProps {
    message: string;
    statusIsLoading: boolean;
}

export function Message({ message, statusIsLoading }: MessageProps) {
    return (
        <output id="message" className={statusIsLoading ? "loading" : ""}>
            {statusIsLoading ? "Loading rates..." : message}
        </output>
    );
}
