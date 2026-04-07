import { Request, Response } from "express";

import {prisma} from "../../config/prisma";
import prismaErrorCodes from "../../config/prismaErrorCodes.json";

import { Prisma } from "../../generated/prisma/client";
import { PrismaClientValidationError } from "@prisma/client/runtime/client";
import { handleErrors } from "../helpers/handleErrors";

export default {
    list: async (request: Request, response: Response) => {
        try {
            const users = await prisma.personagens.findMany({});
            return response.status(200).json(users);
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError || e instanceof PrismaClientValidationError){
                // @ts-ignore
                return response.status(prismaErrorCodes[e.code] || 500).json(e.message);
            };
            return response.status(500).json("Unkown error. try again later");
        };
    },

    create: async (request: Request, response: Response) => {
        try {
            const { name, email } = request.body;

            if (!name || !email) {
                return response.status(400).json("Dados do aluno incompletos")
            }

            const users = await prisma.personagens.create({
                data: {
                    email,
                    name
                },
            });
            return response.status(201).json(users);
        } catch (e) {
            return handleErrors(e, response);
        };
    },

    getById: async (request: Request, response: Response) => {
        try {
            const { id } = request.params;
            const user = await prisma.personagens.findUnique({
                where: {
                    id: +id,
                },
            });
            return response.status(200).json(user);
        } catch (e) {
            return handleErrors(e, response);
        };
    },

    update: async (request: Request, response: Response) => {
        try {
            const { id } = request.params;
            const { name, email } = request.body;
            
            const user = await prisma.personagens.update({
                data: {
                    name,
                    email,
                },
                where: { id: +id },
            });

            return response.status(200).json(user);
        } catch (e) {
            return handleErrors(e, response);
        };
    },

    delete: async (request: Request, response: Response) => {
        try {
            const { id } = request.params;
            
            const user = await prisma.personagens.delete({
                where: {
                    id: +id
                }
            })
            
            return response.status(200).json(user);
        } catch (e) {
            return handleErrors(e, response);
        };
    }
};