"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  CompanySchema,
  type CompanyInput,
} from "@/lib/validations/company";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function createCompany(
  data: CompanyInput
) {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      error: "Unauthorized.",
    };
  }

  const validated = CompanySchema.safeParse(data);

  if (!validated.success) {
    return {
      success: false,
      error: "Invalid company information.",
      fieldErrors: validated.error.flatten().fieldErrors,
    };
  }

  const {
    name,
    website,
    industry,
    headquarters,
    description,
    
  } = validated.data;

  try {
    // Employer can only own one company
    const existingCompany =
      await prisma.company.findFirst({
        where: {
          ownerId: session.user.id,
        },
      });

    if (existingCompany) {
      return {
        success: false,
        error: "You already have a company profile.",
      };
    }

    const slug = slugify(name);

    const slugExists =
      await prisma.company.findUnique({
        where: {
          slug,
        },
      });

    if (slugExists) {
      return {
        success: false,
        error:
          "A company with a similar name already exists.",
      };
    }

    const company = await prisma.company.create({
      data: {
        name,
        slug,
        website: website || null,
        industry: industry || null,
        headquarters: headquarters || null,
        description: description || null,
        ownerId: session.user.id,
      },
    });

    return {
      success: true,
      message: "Company created successfully.",
      companyId: company.id,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      error:
        "Something went wrong while creating your company.",
    };
  }
}

export async function updateCompany(
  data: CompanyInput
) {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      success: false,
      error: "Unauthorized.",
    };
  }

  const validated = CompanySchema.safeParse(data);

  if (!validated.success) {
    return {
      success: false,
      error: "Invalid company information.",
      fieldErrors: validated.error.flatten().fieldErrors,
    };
  }

  const {
    name,
    website,
    industry,
    headquarters,
    description,
  } = validated.data;

  try {
    const company = await prisma.company.findFirst({
      where: {
        ownerId: session.user.id,
      },
    });

    if (!company) {
      return {
        success: false,
        error: "Company not found.",
      };
    }

    const slug = slugify(name);

    const slugOwner = await prisma.company.findFirst({
      where: {
        slug,
        NOT: {
          id: company.id,
        },
      },
    });

    if (slugOwner) {
      return {
        success: false,
        error:
          "Another company already uses this name.",
      };
    }

    await prisma.company.update({
      where: {
        id: company.id,
      },
      data: {
        name,
        slug,
        website: website || null,
        industry: industry || null,
        headquarters: headquarters || null,
        description: description || null,
      },
    });

    return {
      success: true,
      message: "Company updated successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      error: "Failed to update company.",
    };
  }
}

export async function getMyCompany() {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  return prisma.company.findFirst({
    where: {
      ownerId: session.user.id,
    },
  });
}