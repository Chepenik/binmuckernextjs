import { fireEvent, render, screen } from '@testing-library/react';
import { WritingSearch } from './WritingSearch';

const posts = [
  { id: 'a1', title: 'Day 2', date: '2023-05-17T01:13:26.000Z', tags: ['golf'], excerpt: 'Hit the links', readingTime: 1 },
  { id: 'b2', title: 'Day 1', date: '2023-05-16T01:13:26.000Z', tags: ['bitcoin'], excerpt: 'Stack sats', readingTime: 2 },
];

describe('WritingSearch', () => {
  const fetchMock = jest.fn();
  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue({ ok: true, json: async () => posts });
    global.fetch = fetchMock;
    render(<WritingSearch><p>latest posts</p></WritingSearch>);
  });

  it('downloads the index only on focus, once', async () => {
    expect(fetchMock).not.toHaveBeenCalled();
    const input = screen.getByRole('searchbox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'BITCOIN day' } });
    expect(await screen.findByText('1 match')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/blog/daily/b2');
    expect(screen.queryByText('latest posts')).not.toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByText('latest posts')).toBeInTheDocument();
  });

  it('retries after a failed download', async () => {
    fetchMock.mockRejectedValueOnce(new Error('offline'));
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'golf' } });
    expect(await screen.findByText(/could not load/)).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'golf ' } });
    expect(await screen.findByText('1 match')).toBeInTheDocument();
  });
});
