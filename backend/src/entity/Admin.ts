import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import { Field, ID, ObjectType } from "type-graphql";

@ObjectType()
@Entity()
export class Admin {
    @Field(() => ID)
    @PrimaryGeneratedColumn("uuid")
    id: string;

        @Field()    
    @Column({ unique: true })
    email: string;

    @Field()
    @Column()
    password: string;
}