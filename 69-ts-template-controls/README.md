# 69-ts-template-controls

Delegated listeners on controls whose markup is in server templates, for veoagents #469: an
Express server rendering EJS views (server/) and a jQuery client (web/) that binds its handlers
by delegation from the document. The UIElements are labelled from the templates' elements
(`Publish post`, a link's `title`); a selector two templates match with different text keeps its
selector label.
