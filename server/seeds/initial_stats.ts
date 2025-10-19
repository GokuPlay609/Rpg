import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("stats").del();

    // Inserts seed entries
    await knex("stats").insert([
        { name: "Health" },
        { name: "Mana" },
        { name: "Strength" },
        { name: "Agility" },
        { name: "Intelligence" }
    ]);
};