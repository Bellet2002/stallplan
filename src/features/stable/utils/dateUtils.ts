
export function addDays(ds: string, n: number): string {
    const d = new Date(ds + "T00:00:00");
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
}

export function fmtLong(ds: string): string {
    const d = new Date(ds + "T00:00:00");
    return d.toLocaleDateString("sv-SE", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export function fmtShort(ds: string): string {
    const d = new Date(ds + "T00:00:00");
    return d.toLocaleDateString("sv-SE", {
        weekday: "short",
        day: "numeric",
        month: "short",
    });
}

export function fmtWday(
    ds: string,
    fmt: "short" | "long" = "short"
): string {
    const d = new Date(ds + "T00:00:00");
    return d.toLocaleDateString("sv-SE", {
        weekday: fmt,
    });
}

export function weekMondayOf(ds: string): string {
    const d = new Date(ds + "T00:00:00");
    const day = d.getDay();
    const diff = (day + 6) % 7;

    d.setDate(d.getDate() - diff);

    return d.toISOString().slice(0, 10);
}

export function getToday(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}