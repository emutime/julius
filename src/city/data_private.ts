import { map_point, map_tile } from 'map/point';
import { StructView } from '../../ext/crt';
// ADR-009: city_data_t 及所有嵌套 struct 统一为 buffer-backed packed StructView。
// 布局按 C 声明顺序与字段宽度累加（packed，不含 padding），little-endian。

class house_demands_view extends StructView {
    declare public missing: house_demands_view_missing;
    declare public requiring: house_demands_view_requiring;
    declare public health: number;
    declare public religion: number;
    declare public education: number;
    declare public entertainment: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(100);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 100);
        this.defineScalars({
            health: { offset: 84, kind: 'i32' },
            religion: { offset: 88, kind: 'i32' },
            education: { offset: 92, kind: 'i32' },
            entertainment: { offset: 96, kind: 'i32' },
        });
        this.missing = new house_demands_view_missing(store, base + 0);
        this.requiring = new house_demands_view_requiring(store, base + 60);
    }
}

class house_demands_view_missing extends StructView {
    declare public well: number;
    declare public fountain: number;
    declare public entertainment: number;
    declare public more_entertainment: number;
    declare public education: number;
    declare public more_education: number;
    declare public religion: number;
    declare public second_religion: number;
    declare public third_religion: number;
    declare public barber: number;
    declare public bathhouse: number;
    declare public clinic: number;
    declare public hospital: number;
    declare public food: number;
    declare public second_wine: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(60);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 60);
        this.defineScalars({
            well: { offset: 0, kind: 'i32' },
            fountain: { offset: 4, kind: 'i32' },
            entertainment: { offset: 8, kind: 'i32' },
            more_entertainment: { offset: 12, kind: 'i32' },
            education: { offset: 16, kind: 'i32' },
            more_education: { offset: 20, kind: 'i32' },
            religion: { offset: 24, kind: 'i32' },
            second_religion: { offset: 28, kind: 'i32' },
            third_religion: { offset: 32, kind: 'i32' },
            barber: { offset: 36, kind: 'i32' },
            bathhouse: { offset: 40, kind: 'i32' },
            clinic: { offset: 44, kind: 'i32' },
            hospital: { offset: 48, kind: 'i32' },
            food: { offset: 52, kind: 'i32' },
            second_wine: { offset: 56, kind: 'i32' },
        });
    }
}

class house_demands_view_requiring extends StructView {
    declare public school: number;
    declare public library: number;
    declare public barber: number;
    declare public bathhouse: number;
    declare public clinic: number;
    declare public religion: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(24);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 24);
        this.defineScalars({
            school: { offset: 0, kind: 'i32' },
            library: { offset: 4, kind: 'i32' },
            barber: { offset: 8, kind: 'i32' },
            bathhouse: { offset: 12, kind: 'i32' },
            clinic: { offset: 16, kind: 'i32' },
            religion: { offset: 20, kind: 'i32' },
        });
    }
}

class finance_overview_view extends StructView {
    declare public income: finance_overview_view_income;
    declare public expenses: finance_overview_view_expenses;
    declare public net_in_out: number;
    declare public balance: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(56);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 56);
        this.defineScalars({
            net_in_out: { offset: 48, kind: 'i32' },
            balance: { offset: 52, kind: 'i32' },
        });
        this.income = new finance_overview_view_income(store, base + 0);
        this.expenses = new finance_overview_view_expenses(store, base + 16);
    }
}

class finance_overview_view_income extends StructView {
    declare public taxes: number;
    declare public exports: number;
    declare public donated: number;
    declare public total: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(16);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 16);
        this.defineScalars({
            taxes: { offset: 0, kind: 'i32' },
            exports: { offset: 4, kind: 'i32' },
            donated: { offset: 8, kind: 'i32' },
            total: { offset: 12, kind: 'i32' },
        });
    }
}

class finance_overview_view_expenses extends StructView {
    declare public imports: number;
    declare public wages: number;
    declare public construction: number;
    declare public interest: number;
    declare public salary: number;
    declare public sundries: number;
    declare public tribute: number;
    declare public total: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(32);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 32);
        this.defineScalars({
            imports: { offset: 0, kind: 'i32' },
            wages: { offset: 4, kind: 'i32' },
            construction: { offset: 8, kind: 'i32' },
            interest: { offset: 12, kind: 'i32' },
            salary: { offset: 16, kind: 'i32' },
            sundries: { offset: 20, kind: 'i32' },
            tribute: { offset: 24, kind: 'i32' },
            total: { offset: 28, kind: 'i32' },
        });
    }
}

class labor_category_data_view extends StructView {
    declare public workers_needed: number;
    declare public workers_allocated: number;
    declare public buildings: number;
    declare public priority: number;
    declare public total_houses_covered: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(20);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 20);
        this.defineScalars({
            workers_needed: { offset: 0, kind: 'i32' },
            workers_allocated: { offset: 4, kind: 'i32' },
            buildings: { offset: 8, kind: 'i32' },
            priority: { offset: 12, kind: 'i32' },
            total_houses_covered: { offset: 16, kind: 'i32' },
        });
    }
}

class emperor_gift_view extends StructView {
    declare public id: number;
    declare public cost: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(8);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 8);
        this.defineScalars({
            id: { offset: 0, kind: 'i32' },
            cost: { offset: 4, kind: 'i32' },
        });
    }
}

export class god_status extends StructView {
    declare public happiness: number;
    declare public target_happiness: number;
    declare public wrath_bolts: number;
    declare public blessing_done: number;
    declare public small_curse_done: number;
    declare public months_since_festival: number;
    declare public unused1: number;
    declare public unused2: number;
    declare public unused3: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(12);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 12);
        this.defineScalars({
            happiness: { offset: 0, kind: 'i8' },
            target_happiness: { offset: 1, kind: 'i8' },
            wrath_bolts: { offset: 2, kind: 'i8' },
            blessing_done: { offset: 3, kind: 'i8' },
            small_curse_done: { offset: 4, kind: 'i8' },
            months_since_festival: { offset: 5, kind: 'i32' },
            unused1: { offset: 9, kind: 'i8' },
            unused2: { offset: 10, kind: 'i8' },
            unused3: { offset: 11, kind: 'i8' },
        });
    }
}

export class city_data_t extends StructView {
    declare public building: city_data_t_building;
    declare public figure: city_data_t_figure;
    declare public houses: house_demands_view;
    declare public emperor: city_data_t_emperor;
    declare public military: city_data_t_military;
    declare public distant_battle: city_data_t_distant_battle;
    declare public finance: city_data_t_finance;
    declare public taxes: city_data_t_taxes;
    declare public population: city_data_t_population;
    declare public labor: city_data_t_labor;
    declare public migration: city_data_t_migration;
    declare public sentiment: city_data_t_sentiment;
    declare public health: city_data_t_health;
    declare public ratings: city_data_t_ratings;
    declare public culture: city_data_t_culture;
    declare public religion: city_data_t_religion;
    declare public entertainment: city_data_t_entertainment;
    declare public festival: city_data_t_festival;
    declare public resource: city_data_t_resource;
    declare public sound: city_data_t_sound;
    declare public trade: city_data_t_trade;
    declare public map: city_data_t_map;
    declare public mission: city_data_t_mission;
    declare public unused: city_data_t_unused;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(36190);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 36190);
        this.building = new city_data_t_building(store, base + 0);
        this.figure = new city_data_t_figure(store, base + 85);
        this.houses = new house_demands_view(store, base + 111);
        this.emperor = new city_data_t_emperor(store, base + 211);
        this.military = new city_data_t_military(store, base + 303);
        this.distant_battle = new city_data_t_distant_battle(store, base + 314);
        this.finance = new city_data_t_finance(store, base + 325);
        this.taxes = new city_data_t_taxes(store, base + 489);
        this.population = new city_data_t_population(store, base + 549);
        this.labor = new city_data_t_labor(store, base + 10541);
        this.migration = new city_data_t_migration(store, base + 10773);
        this.sentiment = new city_data_t_sentiment(store, base + 10825);
        this.health = new city_data_t_health(store, base + 10858);
        this.ratings = new city_data_t_ratings(store, base + 10870);
        this.culture = new city_data_t_culture(store, base + 10974);
        this.religion = new city_data_t_religion(store, base + 10994);
        this.entertainment = new city_data_t_entertainment(store, base + 11078);
        this.festival = new city_data_t_festival(store, base + 11126);
        this.resource = new city_data_t_resource(store, base + 11178);
        this.sound = new city_data_t_sound(store, base + 11532);
        this.trade = new city_data_t_trade(store, base + 11544);
        this.map = new city_data_t_map(store, base + 11568);
        this.mission = new city_data_t_mission(store, base + 11696);
        this.unused = new city_data_t_unused(store, base + 11732);
    }
}

class city_data_t_building extends StructView {
    declare public senate_placed: number;
    declare public senate_x: number;
    declare public senate_y: number;
    declare public senate_grid_offset: number;
    declare public senate_building_id: number;
    declare public hippodrome_placed: number;
    declare public barracks_x: number;
    declare public barracks_y: number;
    declare public barracks_grid_offset: number;
    declare public barracks_building_id: number;
    declare public barracks_placed: number;
    declare public distribution_center_x: number;
    declare public distribution_center_y: number;
    declare public distribution_center_grid_offset: number;
    declare public distribution_center_building_id: number;
    declare public distribution_center_placed: number;
    declare public trade_center_building_id: number;
    declare public triumphal_arches_available: number;
    declare public triumphal_arches_placed: number;
    declare public working_wharfs: number;
    declare public shipyard_boats_requested: number;
    declare public working_docks: number;
    declare public working_dock_ids: number[];
    declare public mission_post_operational: number;
    declare public main_native_meeting: map_point;
    declare public unknown_value: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(85);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 85);
        this.defineScalars({
            senate_placed: { offset: 0, kind: 'i16' },
            senate_x: { offset: 2, kind: 'u8' },
            senate_y: { offset: 3, kind: 'u8' },
            senate_grid_offset: { offset: 4, kind: 'i16' },
            senate_building_id: { offset: 6, kind: 'i32' },
            hippodrome_placed: { offset: 10, kind: 'i32' },
            barracks_x: { offset: 14, kind: 'i8' },
            barracks_y: { offset: 15, kind: 'i8' },
            barracks_grid_offset: { offset: 16, kind: 'i16' },
            barracks_building_id: { offset: 18, kind: 'i32' },
            barracks_placed: { offset: 22, kind: 'i32' },
            distribution_center_x: { offset: 26, kind: 'i8' },
            distribution_center_y: { offset: 27, kind: 'i8' },
            distribution_center_grid_offset: { offset: 28, kind: 'i16' },
            distribution_center_building_id: { offset: 30, kind: 'i32' },
            distribution_center_placed: { offset: 34, kind: 'i32' },
            trade_center_building_id: { offset: 38, kind: 'i32' },
            triumphal_arches_available: { offset: 42, kind: 'i8' },
            triumphal_arches_placed: { offset: 43, kind: 'i8' },
            working_wharfs: { offset: 44, kind: 'i16' },
            shipyard_boats_requested: { offset: 46, kind: 'i32' },
            working_docks: { offset: 50, kind: 'i16' },
            mission_post_operational: { offset: 72, kind: 'i32' },
            unknown_value: { offset: 84, kind: 'i8' },
        });
        this.defineArrays({
            working_dock_ids: { offset: 52, kind: 'i16', length: 10 },
        });
        this.main_native_meeting = new map_point(store, base + 76);
    }
}

class city_data_t_figure extends StructView {
    declare public animals: number;
    declare public attacking_natives: number;
    declare public enemies: number;
    declare public imperial_soldiers: number;
    declare public rioters: number;
    declare public soldiers: number;
    declare public security_breach_duration: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(26);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 26);
        this.defineScalars({
            animals: { offset: 0, kind: 'i16' },
            attacking_natives: { offset: 2, kind: 'i32' },
            enemies: { offset: 6, kind: 'i32' },
            imperial_soldiers: { offset: 10, kind: 'i32' },
            rioters: { offset: 14, kind: 'i32' },
            soldiers: { offset: 18, kind: 'i32' },
            security_breach_duration: { offset: 22, kind: 'i32' },
        });
    }
}

class city_data_t_emperor extends StructView {
    declare public gifts: emperor_gift_view[];
    declare public selected_gift_size: number;
    declare public months_since_gift: number;
    declare public gift_overdose_penalty: number;
    declare public debt_state: number;
    declare public months_in_debt: number;
    declare public player_rank: number;
    declare public salary_rank: number;
    declare public salary_amount: number;
    declare public donate_amount: number;
    declare public personal_savings: number;
    declare public invasion: city_data_t_emperor_invasion;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(92);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 92);
        this.defineScalars({
            selected_gift_size: { offset: 24, kind: 'i32' },
            months_since_gift: { offset: 28, kind: 'i32' },
            gift_overdose_penalty: { offset: 32, kind: 'i32' },
            debt_state: { offset: 36, kind: 'i32' },
            months_in_debt: { offset: 40, kind: 'i32' },
            player_rank: { offset: 44, kind: 'i32' },
            salary_rank: { offset: 48, kind: 'i32' },
            salary_amount: { offset: 52, kind: 'i32' },
            donate_amount: { offset: 56, kind: 'i32' },
            personal_savings: { offset: 60, kind: 'i32' },
        });
        this.gifts = new Array(3);
        for (let i: number = 0; i < 3; i++) {
            this.gifts[i] = new emperor_gift_view(store, base + 0 + i * 8);
        }
        this.invasion = new city_data_t_emperor_invasion(store, base + 64);
    }
}

class city_data_t_emperor_invasion extends StructView {
    declare public count: number;
    declare public size: number;
    declare public soldiers_killed: number;
    declare public warnings_given: number;
    declare public days_until_invasion: number;
    declare public duration_day_countdown: number;
    declare public retreat_message_shown: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(28);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 28);
        this.defineScalars({
            count: { offset: 0, kind: 'i32' },
            size: { offset: 4, kind: 'i32' },
            soldiers_killed: { offset: 8, kind: 'i32' },
            warnings_given: { offset: 12, kind: 'i32' },
            days_until_invasion: { offset: 16, kind: 'i32' },
            duration_day_countdown: { offset: 20, kind: 'i32' },
            retreat_message_shown: { offset: 24, kind: 'i32' },
        });
    }
}

class city_data_t_military extends StructView {
    declare public total_legions: number;
    declare public total_soldiers: number;
    declare public empire_service_legions: number;
    declare public legionary_legions: number;
    declare public native_attack_duration: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(11);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 11);
        this.defineScalars({
            total_legions: { offset: 0, kind: 'u8' },
            total_soldiers: { offset: 1, kind: 'u8' },
            empire_service_legions: { offset: 2, kind: 'u8' },
            legionary_legions: { offset: 3, kind: 'i32' },
            native_attack_duration: { offset: 7, kind: 'i32' },
        });
    }
}

class city_data_t_distant_battle extends StructView {
    declare public city: number;
    declare public city_foreign_months_left: number;
    declare public total_count: number;
    declare public won_count: number;
    declare public enemy_strength: number;
    declare public roman_strength: number;
    declare public months_until_battle: number;
    declare public roman_months_to_travel_forth: number;
    declare public roman_months_to_travel_back: number;
    declare public enemy_months_traveled: number;
    declare public roman_months_traveled: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(11);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 11);
        this.defineScalars({
            city: { offset: 0, kind: 'u8' },
            city_foreign_months_left: { offset: 1, kind: 'i8' },
            total_count: { offset: 2, kind: 'i8' },
            won_count: { offset: 3, kind: 'i8' },
            enemy_strength: { offset: 4, kind: 'u8' },
            roman_strength: { offset: 5, kind: 'u8' },
            months_until_battle: { offset: 6, kind: 'i8' },
            roman_months_to_travel_forth: { offset: 7, kind: 'i8' },
            roman_months_to_travel_back: { offset: 8, kind: 'i8' },
            enemy_months_traveled: { offset: 9, kind: 'i8' },
            roman_months_traveled: { offset: 10, kind: 'i8' },
        });
    }
}

class city_data_t_finance extends StructView {
    declare public treasury: number;
    declare public tax_percentage: number;
    declare public estimated_tax_income: number;
    declare public estimated_wages: number;
    declare public last_year: finance_overview_view;
    declare public this_year: finance_overview_view;
    declare public interest_so_far: number;
    declare public salary_so_far: number;
    declare public wages_so_far: number;
    declare public stolen_this_year: number;
    declare public stolen_last_year: number;
    declare public cheated_money: number;
    declare public tribute_not_paid_last_year: number;
    declare public tribute_not_paid_total_years: number;
    declare public wage_rate_paid_this_year: number;
    declare public wage_rate_paid_last_year: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(164);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 164);
        this.defineScalars({
            treasury: { offset: 0, kind: 'i32' },
            tax_percentage: { offset: 4, kind: 'i32' },
            estimated_tax_income: { offset: 8, kind: 'i32' },
            estimated_wages: { offset: 12, kind: 'i32' },
            interest_so_far: { offset: 128, kind: 'i32' },
            salary_so_far: { offset: 132, kind: 'i32' },
            wages_so_far: { offset: 136, kind: 'i32' },
            stolen_this_year: { offset: 140, kind: 'i16' },
            stolen_last_year: { offset: 142, kind: 'i16' },
            cheated_money: { offset: 144, kind: 'i32' },
            tribute_not_paid_last_year: { offset: 148, kind: 'i32' },
            tribute_not_paid_total_years: { offset: 152, kind: 'i32' },
            wage_rate_paid_this_year: { offset: 156, kind: 'i32' },
            wage_rate_paid_last_year: { offset: 160, kind: 'i32' },
        });
        this.last_year = new finance_overview_view(store, base + 16);
        this.this_year = new finance_overview_view(store, base + 72);
    }
}

class city_data_t_taxes extends StructView {
    declare public taxed_plebs: number;
    declare public taxed_patricians: number;
    declare public untaxed_plebs: number;
    declare public untaxed_patricians: number;
    declare public percentage_taxed_plebs: number;
    declare public percentage_taxed_patricians: number;
    declare public percentage_taxed_people: number;
    declare public yearly: city_data_t_taxes_yearly;
    declare public monthly: city_data_t_taxes_monthly;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(60);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 60);
        this.defineScalars({
            taxed_plebs: { offset: 0, kind: 'i32' },
            taxed_patricians: { offset: 4, kind: 'i32' },
            untaxed_plebs: { offset: 8, kind: 'i32' },
            untaxed_patricians: { offset: 12, kind: 'i32' },
            percentage_taxed_plebs: { offset: 16, kind: 'i32' },
            percentage_taxed_patricians: { offset: 20, kind: 'i32' },
            percentage_taxed_people: { offset: 24, kind: 'i32' },
        });
        this.yearly = new city_data_t_taxes_yearly(store, base + 28);
        this.monthly = new city_data_t_taxes_monthly(store, base + 44);
    }
}

class city_data_t_taxes_yearly extends StructView {
    declare public collected_plebs: number;
    declare public collected_patricians: number;
    declare public uncollected_plebs: number;
    declare public uncollected_patricians: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(16);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 16);
        this.defineScalars({
            collected_plebs: { offset: 0, kind: 'i32' },
            collected_patricians: { offset: 4, kind: 'i32' },
            uncollected_plebs: { offset: 8, kind: 'i32' },
            uncollected_patricians: { offset: 12, kind: 'i32' },
        });
    }
}

class city_data_t_taxes_monthly extends StructView {
    declare public collected_plebs: number;
    declare public collected_patricians: number;
    declare public uncollected_plebs: number;
    declare public uncollected_patricians: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(16);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 16);
        this.defineScalars({
            collected_plebs: { offset: 0, kind: 'i32' },
            collected_patricians: { offset: 4, kind: 'i32' },
            uncollected_plebs: { offset: 8, kind: 'i32' },
            uncollected_patricians: { offset: 12, kind: 'i32' },
        });
    }
}

class city_data_t_population extends StructView {
    declare public population: number;
    declare public population_last_year: number;
    declare public school_age: number;
    declare public academy_age: number;
    declare public working_age: number;
    declare public monthly: city_data_t_population_monthly;
    declare public at_age: number[];
    declare public at_level: number[];
    declare public yearly_update_requested: number;
    declare public yearly_births: number;
    declare public yearly_deaths: number;
    declare public lost_removal: number;
    declare public lost_homeless: number;
    declare public lost_troop_request: number;
    declare public last_change: number;
    declare public total_all_years: number;
    declare public total_years: number;
    declare public average_per_year: number;
    declare public highest_ever: number;
    declare public total_capacity: number;
    declare public room_in_houses: number;
    declare public people_in_tents: number;
    declare public people_in_tents_shacks: number;
    declare public people_in_large_insula_and_above: number;
    declare public people_in_villas_palaces: number;
    declare public percentage_plebs: number;
    declare public last_used_house_add: number;
    declare public last_used_house_remove: number;
    declare public graph_order: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(9992);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 9992);
        this.defineScalars({
            population: { offset: 0, kind: 'i32' },
            population_last_year: { offset: 4, kind: 'i32' },
            school_age: { offset: 8, kind: 'i32' },
            academy_age: { offset: 12, kind: 'i32' },
            working_age: { offset: 16, kind: 'i32' },
            yearly_update_requested: { offset: 9908, kind: 'i32' },
            yearly_births: { offset: 9912, kind: 'i32' },
            yearly_deaths: { offset: 9916, kind: 'i32' },
            lost_removal: { offset: 9920, kind: 'i32' },
            lost_homeless: { offset: 9924, kind: 'i32' },
            lost_troop_request: { offset: 9928, kind: 'i32' },
            last_change: { offset: 9932, kind: 'i32' },
            total_all_years: { offset: 9936, kind: 'i32' },
            total_years: { offset: 9940, kind: 'i32' },
            average_per_year: { offset: 9944, kind: 'i32' },
            highest_ever: { offset: 9948, kind: 'i32' },
            total_capacity: { offset: 9952, kind: 'i32' },
            room_in_houses: { offset: 9956, kind: 'i32' },
            people_in_tents: { offset: 9960, kind: 'i32' },
            people_in_tents_shacks: { offset: 9964, kind: 'i32' },
            people_in_large_insula_and_above: { offset: 9968, kind: 'i32' },
            people_in_villas_palaces: { offset: 9972, kind: 'i32' },
            percentage_plebs: { offset: 9976, kind: 'i32' },
            last_used_house_add: { offset: 9980, kind: 'i32' },
            last_used_house_remove: { offset: 9984, kind: 'i32' },
            graph_order: { offset: 9988, kind: 'i32' },
        });
        this.defineArrays({
            at_age: { offset: 9628, kind: 'i16', length: 100 },
            at_level: { offset: 9828, kind: 'i32', length: 20 },
        });
        this.monthly = new city_data_t_population_monthly(store, base + 20);
    }
}

class city_data_t_population_monthly extends StructView {
    declare public values: number[];
    declare public next_index: number;
    declare public count: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(9608);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 9608);
        this.defineScalars({
            next_index: { offset: 9600, kind: 'i32' },
            count: { offset: 9604, kind: 'i32' },
        });
        this.defineArrays({
            values: { offset: 0, kind: 'i32', length: 2400 },
        });
    }
}

class city_data_t_labor extends StructView {
    declare public wages: number;
    declare public wages_rome: number;
    declare public workers_available: number;
    declare public workers_employed: number;
    declare public workers_unemployed: number;
    declare public workers_needed: number;
    declare public unemployment_percentage: number;
    declare public unemployment_percentage_for_senate: number;
    declare public categories: labor_category_data_view[];
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(232);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 232);
        this.defineScalars({
            wages: { offset: 0, kind: 'i32' },
            wages_rome: { offset: 4, kind: 'i32' },
            workers_available: { offset: 8, kind: 'i32' },
            workers_employed: { offset: 12, kind: 'i32' },
            workers_unemployed: { offset: 16, kind: 'i32' },
            workers_needed: { offset: 20, kind: 'i32' },
            unemployment_percentage: { offset: 24, kind: 'i32' },
            unemployment_percentage_for_senate: { offset: 28, kind: 'i32' },
        });
        this.categories = new Array(10);
        for (let i: number = 0; i < 10; i++) {
            this.categories[i] = new labor_category_data_view(store, base + 32 + i * 20);
        }
    }
}

class city_data_t_migration extends StructView {
    declare public immigration_duration: number;
    declare public emigration_duration: number;
    declare public immigration_amount_per_batch: number;
    declare public emigration_amount_per_batch: number;
    declare public immigration_queue_size: number;
    declare public emigration_queue_size: number;
    declare public immigrated_today: number;
    declare public emigrated_today: number;
    declare public refused_immigrants_today: number;
    declare public no_immigration_cause: number;
    declare public percentage: number;
    declare public newcomers: number;
    declare public emigration_message_shown: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(52);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 52);
        this.defineScalars({
            immigration_duration: { offset: 0, kind: 'i32' },
            emigration_duration: { offset: 4, kind: 'i32' },
            immigration_amount_per_batch: { offset: 8, kind: 'i32' },
            emigration_amount_per_batch: { offset: 12, kind: 'i32' },
            immigration_queue_size: { offset: 16, kind: 'i32' },
            emigration_queue_size: { offset: 20, kind: 'i32' },
            immigrated_today: { offset: 24, kind: 'i32' },
            emigrated_today: { offset: 28, kind: 'i32' },
            refused_immigrants_today: { offset: 32, kind: 'i32' },
            no_immigration_cause: { offset: 36, kind: 'i32' },
            percentage: { offset: 40, kind: 'i32' },
            newcomers: { offset: 44, kind: 'i32' },
            emigration_message_shown: { offset: 48, kind: 'i32' },
        });
    }
}

class city_data_t_sentiment extends StructView {
    declare public value: number;
    declare public previous_value: number;
    declare public message_delay: number;
    declare public include_tents: number;
    declare public unemployment: number;
    declare public wages: number;
    declare public low_mood_cause: number;
    declare public protesters: number;
    declare public criminals: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(33);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 33);
        this.defineScalars({
            value: { offset: 0, kind: 'i32' },
            previous_value: { offset: 4, kind: 'i32' },
            message_delay: { offset: 8, kind: 'i32' },
            include_tents: { offset: 12, kind: 'i8' },
            unemployment: { offset: 13, kind: 'i32' },
            wages: { offset: 17, kind: 'i32' },
            low_mood_cause: { offset: 21, kind: 'i32' },
            protesters: { offset: 25, kind: 'i32' },
            criminals: { offset: 29, kind: 'i32' },
        });
    }
}

class city_data_t_health extends StructView {
    declare public num_hospital_workers: number;
    declare public target_value: number;
    declare public value: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(12);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 12);
        this.defineScalars({
            num_hospital_workers: { offset: 0, kind: 'i32' },
            target_value: { offset: 4, kind: 'i32' },
            value: { offset: 8, kind: 'i32' },
        });
    }
}

class city_data_t_ratings extends StructView {
    declare public culture: number;
    declare public prosperity: number;
    declare public peace: number;
    declare public favor: number;
    declare public culture_points: city_data_t_ratings_culture_points;
    declare public prosperity_treasury_last_year: number;
    declare public prosperity_max: number;
    declare public peace_destroyed_buildings: number;
    declare public peace_years_of_peace: number;
    declare public peace_num_criminals: number;
    declare public peace_num_rioters: number;
    declare public peace_riot_cause: number;
    declare public favor_salary_penalty: number;
    declare public favor_milestone_penalty: number;
    declare public favor_ignored_request_penalty: number;
    declare public favor_last_year: number;
    declare public favor_change: number;
    declare public selected: number;
    declare public culture_explanation: number;
    declare public prosperity_explanation: number;
    declare public peace_explanation: number;
    declare public favor_explanation: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(104);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 104);
        this.defineScalars({
            culture: { offset: 0, kind: 'i32' },
            prosperity: { offset: 4, kind: 'i32' },
            peace: { offset: 8, kind: 'i32' },
            favor: { offset: 12, kind: 'i32' },
            prosperity_treasury_last_year: { offset: 36, kind: 'i32' },
            prosperity_max: { offset: 40, kind: 'i32' },
            peace_destroyed_buildings: { offset: 44, kind: 'i32' },
            peace_years_of_peace: { offset: 48, kind: 'i32' },
            peace_num_criminals: { offset: 52, kind: 'i32' },
            peace_num_rioters: { offset: 56, kind: 'i32' },
            peace_riot_cause: { offset: 60, kind: 'i32' },
            favor_salary_penalty: { offset: 64, kind: 'i32' },
            favor_milestone_penalty: { offset: 68, kind: 'i32' },
            favor_ignored_request_penalty: { offset: 72, kind: 'i32' },
            favor_last_year: { offset: 76, kind: 'i32' },
            favor_change: { offset: 80, kind: 'i32' },
            selected: { offset: 84, kind: 'i32' },
            culture_explanation: { offset: 88, kind: 'i32' },
            prosperity_explanation: { offset: 92, kind: 'i32' },
            peace_explanation: { offset: 96, kind: 'i32' },
            favor_explanation: { offset: 100, kind: 'i32' },
        });
        this.culture_points = new city_data_t_ratings_culture_points(store, base + 16);
    }
}

class city_data_t_ratings_culture_points extends StructView {
    declare public theater: number;
    declare public religion: number;
    declare public school: number;
    declare public library: number;
    declare public academy: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(20);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 20);
        this.defineScalars({
            theater: { offset: 0, kind: 'i32' },
            religion: { offset: 4, kind: 'i32' },
            school: { offset: 8, kind: 'i32' },
            library: { offset: 12, kind: 'i32' },
            academy: { offset: 16, kind: 'i32' },
        });
    }
}

class city_data_t_culture extends StructView {
    declare public average_entertainment: number;
    declare public average_religion: number;
    declare public average_education: number;
    declare public average_health: number;
    declare public religion_coverage: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(20);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 20);
        this.defineScalars({
            average_entertainment: { offset: 0, kind: 'i32' },
            average_religion: { offset: 4, kind: 'i32' },
            average_education: { offset: 8, kind: 'i32' },
            average_health: { offset: 12, kind: 'i32' },
            religion_coverage: { offset: 16, kind: 'i32' },
        });
    }
}

class city_data_t_religion extends StructView {
    declare public gods: god_status[];
    declare public least_happy_god: number;
    declare public angry_message_delay: number;
    declare public venus_curse_active: number;
    declare public neptune_double_trade_active: number;
    declare public neptune_sank_ships: number;
    declare public mars_spirit_power: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(84);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 84);
        this.defineScalars({
            least_happy_god: { offset: 60, kind: 'i32' },
            angry_message_delay: { offset: 64, kind: 'i32' },
            venus_curse_active: { offset: 68, kind: 'i32' },
            neptune_double_trade_active: { offset: 72, kind: 'i32' },
            neptune_sank_ships: { offset: 76, kind: 'i32' },
            mars_spirit_power: { offset: 80, kind: 'i32' },
        });
        this.gods = new Array(5);
        for (let i: number = 0; i < 5; i++) {
            this.gods[i] = new god_status(store, base + 0 + i * 12);
        }
    }
}

class city_data_t_entertainment extends StructView {
    declare public theater_shows: number;
    declare public theater_no_shows_weighted: number;
    declare public amphitheater_shows: number;
    declare public amphitheater_no_shows_weighted: number;
    declare public colosseum_shows: number;
    declare public colosseum_no_shows_weighted: number;
    declare public hippodrome_shows: number;
    declare public hippodrome_no_shows_weighted: number;
    declare public venue_needing_shows: number;
    declare public hippodrome_has_race: number;
    declare public hippodrome_message_shown: number;
    declare public colosseum_message_shown: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(48);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 48);
        this.defineScalars({
            theater_shows: { offset: 0, kind: 'i32' },
            theater_no_shows_weighted: { offset: 4, kind: 'i32' },
            amphitheater_shows: { offset: 8, kind: 'i32' },
            amphitheater_no_shows_weighted: { offset: 12, kind: 'i32' },
            colosseum_shows: { offset: 16, kind: 'i32' },
            colosseum_no_shows_weighted: { offset: 20, kind: 'i32' },
            hippodrome_shows: { offset: 24, kind: 'i32' },
            hippodrome_no_shows_weighted: { offset: 28, kind: 'i32' },
            venue_needing_shows: { offset: 32, kind: 'i32' },
            hippodrome_has_race: { offset: 36, kind: 'i32' },
            hippodrome_message_shown: { offset: 40, kind: 'i32' },
            colosseum_message_shown: { offset: 44, kind: 'i32' },
        });
    }
}

class city_data_t_festival extends StructView {
    declare public planned: city_data_t_festival_planned;
    declare public selected: city_data_t_festival_selected;
    declare public small_cost: number;
    declare public large_cost: number;
    declare public grand_cost: number;
    declare public grand_wine: number;
    declare public not_enough_wine: number;
    declare public months_since_festival: number;
    declare public first_festival_effect_months: number;
    declare public second_festival_effect_months: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(52);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 52);
        this.defineScalars({
            small_cost: { offset: 20, kind: 'i32' },
            large_cost: { offset: 24, kind: 'i32' },
            grand_cost: { offset: 28, kind: 'i32' },
            grand_wine: { offset: 32, kind: 'i32' },
            not_enough_wine: { offset: 36, kind: 'i32' },
            months_since_festival: { offset: 40, kind: 'i32' },
            first_festival_effect_months: { offset: 44, kind: 'i32' },
            second_festival_effect_months: { offset: 48, kind: 'i32' },
        });
        this.planned = new city_data_t_festival_planned(store, base + 0);
        this.selected = new city_data_t_festival_selected(store, base + 12);
    }
}

class city_data_t_festival_planned extends StructView {
    declare public months_to_go: number;
    declare public god: number;
    declare public size: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(12);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 12);
        this.defineScalars({
            months_to_go: { offset: 0, kind: 'i32' },
            god: { offset: 4, kind: 'i32' },
            size: { offset: 8, kind: 'i32' },
        });
    }
}

class city_data_t_festival_selected extends StructView {
    declare public god: number;
    declare public size: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(8);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 8);
        this.defineScalars({
            god: { offset: 0, kind: 'i32' },
            size: { offset: 4, kind: 'i32' },
        });
    }
}

class city_data_t_resource extends StructView {
    declare public space_in_warehouses: number[];
    declare public stored_in_warehouses: number[];
    declare public space_in_workshops: number[];
    declare public stored_in_workshops: number[];
    declare public trade_status: number[];
    declare public export_over: number[];
    declare public stockpiled: number[];
    declare public mothballed: number[];
    declare public wine_types_available: number;
    declare public food_types_available: number;
    declare public food_types_eaten: number;
    declare public granary_food_stored: number[];
    declare public granary_total_stored: number;
    declare public food_supply_months: number;
    declare public food_needed_per_month: number;
    declare public food_consumed_last_month: number;
    declare public food_produced_last_month: number;
    declare public food_produced_this_month: number;
    declare public granaries: city_data_t_resource_granaries;
    declare public last_used_warehouse: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(354);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 354);
        this.defineScalars({
            wine_types_available: { offset: 272, kind: 'i32' },
            food_types_available: { offset: 276, kind: 'i32' },
            food_types_eaten: { offset: 280, kind: 'i32' },
            granary_total_stored: { offset: 312, kind: 'i32' },
            food_supply_months: { offset: 316, kind: 'i32' },
            food_needed_per_month: { offset: 320, kind: 'i32' },
            food_consumed_last_month: { offset: 324, kind: 'i32' },
            food_produced_last_month: { offset: 328, kind: 'i32' },
            food_produced_this_month: { offset: 332, kind: 'i32' },
            last_used_warehouse: { offset: 352, kind: 'i16' },
        });
        this.defineArrays({
            space_in_warehouses: { offset: 0, kind: 'i16', length: 16 },
            stored_in_warehouses: { offset: 32, kind: 'i16', length: 16 },
            space_in_workshops: { offset: 64, kind: 'i32', length: 6 },
            stored_in_workshops: { offset: 88, kind: 'i32', length: 6 },
            trade_status: { offset: 112, kind: 'i16', length: 16 },
            export_over: { offset: 144, kind: 'i16', length: 16 },
            stockpiled: { offset: 176, kind: 'i32', length: 16 },
            mothballed: { offset: 240, kind: 'i16', length: 16 },
            granary_food_stored: { offset: 284, kind: 'i32', length: 7 },
        });
        this.granaries = new city_data_t_resource_granaries(store, base + 336);
    }
}

class city_data_t_resource_granaries extends StructView {
    declare public operating: number;
    declare public not_operating: number;
    declare public not_operating_with_food: number;
    declare public understaffed: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(16);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 16);
        this.defineScalars({
            operating: { offset: 0, kind: 'i32' },
            not_operating: { offset: 4, kind: 'i32' },
            not_operating_with_food: { offset: 8, kind: 'i32' },
            understaffed: { offset: 12, kind: 'i32' },
        });
    }
}

class city_data_t_sound extends StructView {
    declare public march_enemy: number;
    declare public march_horse: number;
    declare public march_wolf: number;
    declare public shoot_arrow: number;
    declare public hit_soldier: number;
    declare public hit_spear: number;
    declare public hit_club: number;
    declare public hit_elephant: number;
    declare public hit_axe: number;
    declare public hit_wolf: number;
    declare public die_citizen: number;
    declare public die_soldier: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(12);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 12);
        this.defineScalars({
            march_enemy: { offset: 0, kind: 'i8' },
            march_horse: { offset: 1, kind: 'i8' },
            march_wolf: { offset: 2, kind: 'i8' },
            shoot_arrow: { offset: 3, kind: 'i8' },
            hit_soldier: { offset: 4, kind: 'i8' },
            hit_spear: { offset: 5, kind: 'i8' },
            hit_club: { offset: 6, kind: 'i8' },
            hit_elephant: { offset: 7, kind: 'i8' },
            hit_axe: { offset: 8, kind: 'i8' },
            hit_wolf: { offset: 9, kind: 'i8' },
            die_citizen: { offset: 10, kind: 'i8' },
            die_soldier: { offset: 11, kind: 'i8' },
        });
    }
}

class city_data_t_trade extends StructView {
    declare public num_land_routes: number;
    declare public num_sea_routes: number;
    declare public land_trade_problem_duration: number;
    declare public sea_trade_problem_duration: number;
    declare public caravan_import_resource: number;
    declare public caravan_backup_import_resource: number;
    declare public docker_import_resource: number;
    declare public docker_export_resource: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(24);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 24);
        this.defineScalars({
            num_land_routes: { offset: 0, kind: 'i16' },
            num_sea_routes: { offset: 2, kind: 'i16' },
            land_trade_problem_duration: { offset: 4, kind: 'i16' },
            sea_trade_problem_duration: { offset: 6, kind: 'i16' },
            caravan_import_resource: { offset: 8, kind: 'i32' },
            caravan_backup_import_resource: { offset: 12, kind: 'i32' },
            docker_import_resource: { offset: 16, kind: 'i32' },
            docker_export_resource: { offset: 20, kind: 'i32' },
        });
    }
}

class city_data_t_map extends StructView {
    declare public entry_point: map_tile;
    declare public exit_point: map_tile;
    declare public entry_flag: map_tile;
    declare public exit_flag: map_tile;
    declare public largest_road_networks: city_data_t_map_largest_road_networks[];
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(128);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 128);
        this.entry_point = new map_tile(store, base + 0);
        this.exit_point = new map_tile(store, base + 12);
        this.entry_flag = new map_tile(store, base + 24);
        this.exit_flag = new map_tile(store, base + 36);
        this.largest_road_networks = new Array(10);
        for (let i: number = 0; i < 10; i++) {
            this.largest_road_networks[i] = new city_data_t_map_largest_road_networks(store, base + 48 + i * 8);
        }
    }
}

class city_data_t_map_largest_road_networks extends StructView {
    declare public id: number;
    declare public size: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(8);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 8);
        this.defineScalars({
            id: { offset: 0, kind: 'i32' },
            size: { offset: 4, kind: 'i32' },
        });
    }
}

class city_data_t_mission extends StructView {
    declare public has_won: number;
    declare public continue_months_left: number;
    declare public continue_months_chosen: number;
    declare public fired_message_shown: number;
    declare public victory_message_shown: number;
    declare public start_saved_game_written: number;
    declare public tutorial_fire_message_shown: number;
    declare public tutorial_disease_message_shown: number;
    declare public tutorial_senate_built: number;
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(36);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 36);
        this.defineScalars({
            has_won: { offset: 0, kind: 'i32' },
            continue_months_left: { offset: 4, kind: 'i32' },
            continue_months_chosen: { offset: 8, kind: 'i32' },
            fired_message_shown: { offset: 12, kind: 'i32' },
            victory_message_shown: { offset: 16, kind: 'i32' },
            start_saved_game_written: { offset: 20, kind: 'i32' },
            tutorial_fire_message_shown: { offset: 24, kind: 'i32' },
            tutorial_disease_message_shown: { offset: 28, kind: 'i32' },
            tutorial_senate_built: { offset: 32, kind: 'i32' },
        });
    }
}

class city_data_t_unused extends StructView {
    declare public other_player: Uint8Array;
    declare public unknown_00a0: number;
    declare public unknown_00a1: number;
    declare public unknown_00a2: number;
    declare public unknown_00a3: number;
    declare public unknown_00a4: number;
    declare public unknown_00a6: number;
    declare public unknown_00a7: number;
    declare public unknown_00c0: number;
    declare public unused_27d0: number;
    declare public unknown_27e0: number[];
    declare public unknown_27f0: number;
    declare public unknown_27f4: number[];
    declare public unknown_2828: number;
    declare public unused_28ca: number;
    declare public unknown_2924: number[];
    declare public unknown_2b6c: number;
    declare public unknown_2c20: number[];
    declare public houses_requiring_unknown_to_evolve: number[];
    declare public unknown_4238: number[];
    declare public unknown_4284: number;
    declare public unknown_4294: number[];
    declare public unknown_4334: number;
    declare public unknown_4374: number[];
    declare public unknown_439c: number[];
    declare public padding_43b2: number[];
    declare public unknown_43d8: number[];
    declare public unknown_43f0: number;
    declare public unused_4454: number;
    declare public unknown_446c: number[];
    declare public unused_4488: number;
    declare public unused_native_force_attack: number;
    declare public unused_44e0: number[];
    declare public unused_44ec: number;
    declare public unused_44f8: number;
    declare public unused_4524: number[];
    declare public unknown_458e: number;
    declare public unused_45a5: number[];
    declare public unknown_464c: number[];
    declare public unknown_order: number;
    declare public faction_id: number;
    declare public faction_bytes: number[];
    public constructor(...args: any[]) {
        const shared: boolean = args.length >= 1 && args[0] instanceof ArrayBuffer;
        const store: ArrayBuffer = shared ? args[0] : new ArrayBuffer(24458);
        const base: number = shared ? (args[1] ?? 0) : 0;
        super(store, base, 24458);
        this.defineScalars({
            unknown_00a0: { offset: 18068, kind: 'i8' },
            unknown_00a1: { offset: 18069, kind: 'i8' },
            unknown_00a2: { offset: 18070, kind: 'i8' },
            unknown_00a3: { offset: 18071, kind: 'i8' },
            unknown_00a4: { offset: 18072, kind: 'i8' },
            unknown_00a6: { offset: 18073, kind: 'i8' },
            unknown_00a7: { offset: 18074, kind: 'i8' },
            unknown_00c0: { offset: 18075, kind: 'i32' },
            unused_27d0: { offset: 18079, kind: 'i32' },
            unknown_27f0: { offset: 18099, kind: 'i16' },
            unknown_2828: { offset: 18137, kind: 'i16' },
            unused_28ca: { offset: 18139, kind: 'i16' },
            unknown_2b6c: { offset: 18413, kind: 'i32' },
            unknown_4284: { offset: 24065, kind: 'i32' },
            unknown_4334: { offset: 24077, kind: 'i32' },
            unknown_43f0: { offset: 24117, kind: 'i32' },
            unused_4454: { offset: 24121, kind: 'i32' },
            unused_4488: { offset: 24141, kind: 'i32' },
            unused_native_force_attack: { offset: 24145, kind: 'i32' },
            unused_44ec: { offset: 24157, kind: 'i32' },
            unused_44f8: { offset: 24161, kind: 'i32' },
            unknown_458e: { offset: 24209, kind: 'u8' },
            unknown_order: { offset: 24448, kind: 'i32' },
            faction_id: { offset: 24452, kind: 'i32' },
        });
        this.defineArrays({
            unknown_27e0: { offset: 18083, kind: 'i32', length: 4 },
            unknown_27f4: { offset: 18101, kind: 'i16', length: 18 },
            unknown_2924: { offset: 18141, kind: 'i8', length: 272 },
            unknown_2c20: { offset: 18417, kind: 'i32', length: 1400 },
            houses_requiring_unknown_to_evolve: { offset: 24017, kind: 'i32', length: 8 },
            unknown_4238: { offset: 24049, kind: 'i32', length: 4 },
            unknown_4294: { offset: 24069, kind: 'i32', length: 2 },
            unknown_4374: { offset: 24081, kind: 'i32', length: 2 },
            unknown_439c: { offset: 24089, kind: 'i16', length: 3 },
            padding_43b2: { offset: 24095, kind: 'i8', length: 2 },
            unknown_43d8: { offset: 24097, kind: 'i32', length: 5 },
            unknown_446c: { offset: 24125, kind: 'i32', length: 4 },
            unused_44e0: { offset: 24149, kind: 'i32', length: 2 },
            unused_4524: { offset: 24165, kind: 'i32', length: 11 },
            unused_45a5: { offset: 24210, kind: 'i8', length: 6 },
            unknown_464c: { offset: 24216, kind: 'i8', length: 232 },
            faction_bytes: { offset: 24456, kind: 'u8', length: 2 },
        });
        this.other_player = new Uint8Array(store, base + 0, 18068);
    }
}

export let city_data: city_data_t = new city_data_t();
