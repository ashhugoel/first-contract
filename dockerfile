# dockerfile
FROM node:20-alpine

# Optional: tools you may want (git, bash). 'sh' is already available.
RUN apk add --no-cache bash

WORKDIR /workspace

# default interactive shell
CMD ["sh"]
