#!/bin/sh
# SPDX-License-Identifier: GPL-3.0-or-later
set -e

# Turns HTTPS on when a certificate is available.
rm -f /etc/nginx/listen/https.conf
if [ -f /etc/nginx/certs/origin.pem ] && [ -f /etc/nginx/certs/origin.key ]; then
  cp /etc/nginx/https.conf /etc/nginx/listen/https.conf
fi

# Keeps access logs for 14 days: a file covers one day and goes 13 days after its last entry.
logs=/var/log/website
mkdir -p "$logs"
chown nginx:nginx "$logs"
while :; do
  find "$logs" -name 'access-*.log' -mtime +12 -delete || true
  sleep 3600
done &
