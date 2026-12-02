export const MOMS_PER_KATEGORI:
    Record<string, number> = {
    present_momssats: 0.25, present_momsfaktor: 1.25,
    bakverk_momssats: 0.12, bakverk_momsfaktor: 1.12,
    lunch_momssats: 0.12, lunch_momsfaktor: 1.12,
    dryck_momssats: 0.12, dryck_momsfaktor: 1.12,
    };

export const RABATTKODER:
    Record<string, {procent: number; minBelopp: number}> = {
    STUDENT: {procent: 0.1, minBelopp: 0},
    VANNER: {procent: 0.15, minBelopp: 100},
    PENSIONÄR: {procent: 0.2, minBelopp: 50},
    };    