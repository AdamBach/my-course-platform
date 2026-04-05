-- DropIndex
DROP INDEX "SendLog_userId_templateSlug_key";

-- CreateIndex
CREATE INDEX "SendLog_userId_templateSlug_sentAt_idx" ON "SendLog"("userId", "templateSlug", "sentAt");
