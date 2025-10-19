import { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable("player_stats", (table) => {
        table.increments("id").primary();
        table.integer("player_id").unsigned().notNullable();
        table.foreign("player_id").references("id").inTable("players");
        table.integer("stat_id").unsigned().notNullable();
        table.foreign("stat_id").references("id").inTable("stats");
        table.integer("value").notNullable();
        table.timestamps(true, true);
    });
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable("player_stats");
}