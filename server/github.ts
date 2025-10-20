import { Octokit } from "@octokit/rest";
import type { Message, User } from "@shared/schema";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const GITHUB_OWNER = process.env.GITHUB_OWNER!;
const GITHUB_REPO = process.env.GITHUB_REPO!;

export async function saveMessageToGitHub(
  message: Message,
  user: User
): Promise<void> {
  try {
    const timestamp = new Date(message.createdAt).getTime();
    const fileName = `${timestamp}-${message.id}.json`;
    // Use email as identifier (sanitize for file paths)
    const sanitizedEmail = user.email.replace(/[^a-zA-Z0-9]/g, '_');
    const filePath = `messages/${sanitizedEmail}/${fileName}`;

    const content = {
      message: {
        id: message.id,
        content: message.content,
        isFromAdmin: message.isFromAdmin,
        createdAt: message.createdAt,
      },
      user: {
        email: user.email,
        phoneNumber: user.phoneNumber,
      },
      metadata: {
        version: "1.0",
        savedAt: new Date().toISOString(),
      },
    };

    const contentBase64 = Buffer.from(
      JSON.stringify(content, null, 2)
    ).toString("base64");

    await octokit.repos.createOrUpdateFileContents({
      owner: GITHUB_OWNER,
      repo: GITHUB_REPO,
      path: filePath,
      message: `Add message from ${user.email}`,
      content: contentBase64,
    });

    console.log(`Message saved to GitHub: ${filePath}`);
  } catch (error) {
    console.error("Failed to save message to GitHub:", error);
    throw error;
  }
}
