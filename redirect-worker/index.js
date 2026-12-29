const TARGET_HOST = 'jualrumahcimahibandung.nicholash3ndra.workers.dev';

export default {
  async fetch(request) {
    const destination = new URL(request.url);
    destination.protocol = 'https:';
    destination.hostname = TARGET_HOST;
    destination.port = '';
    return Response.redirect(destination.toString(), 301);
  },
};
