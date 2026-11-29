import Markdown from 'react-markdown';

export function ReadingText({ body, contemplative }: { body: string; contemplative: boolean }) {
  return (
    <div className={`prose ${contemplative ? 'contemplative' : ''}`}>
      <Markdown>{body}</Markdown>
    </div>
  );
}
