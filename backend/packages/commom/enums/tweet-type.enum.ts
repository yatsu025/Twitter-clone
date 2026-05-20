export const TweetType = {
  TWEET: 'TWEET',
  REPLY: 'REPLY',
  RETWEET: 'RETWEET',
  QUOTE: 'QUOTE',
  COMMENT : 'COMMENT'
} as const;

export type TweetType = typeof TweetType;