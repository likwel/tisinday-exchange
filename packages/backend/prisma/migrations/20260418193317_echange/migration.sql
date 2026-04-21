-- CreateEnum
CREATE TYPE "MobileMoneyType" AS ENUM ('DEPOSIT', 'WITHDRAWAL');

-- CreateEnum
CREATE TYPE "MobileMoneyProvider" AS ENUM ('MVOLA', 'ORANGE_MONEY', 'AIRTEL_MONEY');

-- CreateEnum
CREATE TYPE "MobileMoneyStatus" AS ENUM ('PENDING', 'CONFIRMED', 'PROCESSING', 'COMPLETED', 'REJECTED', 'CANCELLED');

-- CreateTable
CREATE TABLE "MobileMoneyTransaction" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "MobileMoneyType" NOT NULL,
    "provider" "MobileMoneyProvider" NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "cryptoAmount" DOUBLE PRECISION NOT NULL,
    "cryptoCurrency" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "cryptoAddress" TEXT,
    "walletType" TEXT,
    "txHash" TEXT,
    "status" "MobileMoneyStatus" NOT NULL DEFAULT 'PENDING',
    "referenceNumber" TEXT,
    "proofImage" TEXT,
    "adminNotes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MobileMoneyTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TisindayAddress" (
    "id" TEXT NOT NULL,
    "cryptoCurrency" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "network" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TisindayAddress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MobileMoneyAccount" (
    "id" TEXT NOT NULL,
    "provider" "MobileMoneyProvider" NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "accountName" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MobileMoneyAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExchangeRate" (
    "id" TEXT NOT NULL,
    "cryptoCurrency" TEXT NOT NULL,
    "rateInMGA" DOUBLE PRECISION NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExchangeRate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MobileMoneyTransaction_referenceNumber_key" ON "MobileMoneyTransaction"("referenceNumber");

-- CreateIndex
CREATE UNIQUE INDEX "TisindayAddress_cryptoCurrency_network_key" ON "TisindayAddress"("cryptoCurrency", "network");

-- CreateIndex
CREATE UNIQUE INDEX "MobileMoneyAccount_provider_phoneNumber_key" ON "MobileMoneyAccount"("provider", "phoneNumber");

-- CreateIndex
CREATE UNIQUE INDEX "ExchangeRate_cryptoCurrency_key" ON "ExchangeRate"("cryptoCurrency");

-- AddForeignKey
ALTER TABLE "MobileMoneyTransaction" ADD CONSTRAINT "MobileMoneyTransaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
