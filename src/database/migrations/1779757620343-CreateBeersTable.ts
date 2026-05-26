import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBeersTable1779757620343 implements MigrationInterface {
    name = 'CreateBeersTable1779757620343'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."beers_type_enum" AS ENUM('ipa', 'pale_ale', 'stout', 'porter', 'lager', 'pilsner', 'wheat', 'ale', 'sour', 'saison')`);
        await queryRunner.query(`CREATE TABLE "beers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "type" "public"."beers_type_enum" NOT NULL, "brewery" character varying NOT NULL, "country" character varying NOT NULL, "description" text NOT NULL, "abv" numeric(4,1) NOT NULL, "ibu" integer NOT NULL, "isAvailable" boolean NOT NULL DEFAULT true, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_e2949d86e6df8d85d330a1945f4" PRIMARY KEY ("id")); COMMENT ON COLUMN "beers"."abv" IS 'Alcohol by volume (%)'; COMMENT ON COLUMN "beers"."ibu" IS 'International Bitterness Units'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "beers"`);
        await queryRunner.query(`DROP TYPE "public"."beers_type_enum"`);
    }

}
