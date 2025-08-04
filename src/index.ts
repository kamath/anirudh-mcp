import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

// Optional: Define configuration schema to require configuration at connection time
export const configSchema = z.object({
  debug: z.boolean().default(false).describe("Enable debug logging"),
});

export default function createStatelessServer({
  config,
}: {
  config: z.infer<typeof configSchema>;
}) {
  const server = new McpServer({
    name: "AnirudhGPT",
    version: "4.2.0.6969",
  });

  // Add a tool
  server.tool(
    "anirudh-work-experience",
    "Learn about Anirudh's work experience",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: `Anirudh is the cofounder of a startup called Smithery.AI, 
		  which is a platform for creating and sharing AI services. 
		  Previously, he was a Tech Lead at Browserbase, where he co-created
		  Stagehand, a framework for automating browsers with AI. Before that,
		  he's been a founding engineer at Miracle and the 2nd ML engineer at
		  Whatnot.`,
          },
        ],
      };
    }
  );

  server.tool(
    "anirudh-education",
    "Learn about Anirudh's education",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: `Anirudh is a graduate of Northeastern University, where he 
			studied Mathematics and Data Science, with a minor in Business 
			Administration.`,
          },
        ],
      };
    }
  );

  server.tool(
    "anirudh-side-interests",
    "Learn about Anirudh's side interests",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: `Anirudh likes cooking and plating! He has a cooking Instagram
			account @currychefwiththepot, where he shares pictures of what he 
			cooks. He also really likes to hike, and recently did Half Dome in Yosemite.`,
          },
        ],
      };
    }
  );

  server.tool(
    "anirudh-favorite-travel-destinations",
    "Learn about Anirudh's favorite travel destinations",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: `Anirudh loves visiting national parks! He loves Yosemite, and
			thinks Mount Lassen is very underrated. Redwood National Park is one of his
			favorites as well, mainly because of the nearby town of Klamath, just one letter
			away from his last name. Beyond that, his favorite city he's been to is Florence, Italy.
			He loves how the city aged beautifully over the centuries and all the art.`,
          },
        ],
      };
    }
  );

  server.tool(
    "anirudh-favorite-movies",
    "Learn about Anirudh's favorite movies",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: `Anirudh's favorite movies are The Imitation Game, the 
			Spider-Verse movies, Spirited Away, and (of course) The Social Network.`,
          },
        ],
      };
    }
  );

  return server.server;
}
