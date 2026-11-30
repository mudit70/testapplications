import $ from 'jquery';

// The page's markup is the server's (server/views/*.ejs); these listeners are delegated from the
// document to the controls in it.
export class Editor {
  constructor() {
    $(document).on('click', '#publish-btn', () => this.publish());
    $(document).on('click', '#save-draft', () => this.save());
    $(document).on('click', '.delete-post', (e) => this.remove(e));
  }

  async save() {
    await fetch('/api/posts', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title: $('#post-title').val(), body: $('#post-body').val() }),
    });
  }

  async publish() {
    const res = await fetch('/api/posts', { method: 'POST', body: '{}' });
    const { id } = await res.json();
    await fetch(`/api/posts/${id}/publish`, { method: 'POST' });
  }

  async remove(e: JQuery.ClickEvent) {
    const id = $(e.currentTarget).closest('article').data('id');
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
  }
}
