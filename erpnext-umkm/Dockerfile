# syntax=docker/dockerfile:1

ARG ERPNEXT_IMAGE_TAG=v15
FROM frappe/erpnext:${ERPNEXT_IMAGE_TAG}

ARG INSTALL_HRMS=true

USER frappe
WORKDIR /home/frappe/frappe-bench

COPY --chown=frappe:0 apps.json /opt/frappe/apps.json

# Install Frappe HRMS (version-15) when enabled.
# Note: frappe/erpnext declares `sites` as a VOLUME, so any files written under
# `sites/assets` during RUN must be copied back into `/home/frappe/frappe-bench/assets`
# within the same RUN step so main-entrypoint.sh links them at container startup.
RUN set -eux; \
    mkdir -p sites; \
    rm -rf sites/assets; \
    cp -a assets sites/assets; \
    echo "{}" > sites/common_site_config.json; \
    ls -1 apps > sites/apps.txt; \
    if [ "${INSTALL_HRMS}" = "true" ]; then \
        HRMS_URL="$(jq -r '.[] | select(.url | test("hrms$")) | .url' /opt/frappe/apps.json)"; \
        HRMS_BRANCH="$(jq -r '.[] | select(.url | test("hrms$")) | .branch // "version-15"' /opt/frappe/apps.json)"; \
        HRMS_URL="${HRMS_URL:-https://github.com/frappe/hrms}"; \
        HRMS_BRANCH="${HRMS_BRANCH:-version-15}"; \
        bench get-app --branch "${HRMS_BRANCH}" --resolve-deps hrms "${HRMS_URL}"; \
        rm -rf apps/hrms/.git; \
    fi; \
    ls -1 apps > sites/apps.txt; \
    rm -rf /home/frappe/frappe-bench/assets; \
    cp -a /home/frappe/frappe-bench/sites/assets /home/frappe/frappe-bench/assets; \
    chmod -R g=u /home/frappe/frappe-bench/apps /home/frappe/frappe-bench/assets

# Layer local custom app suryabeku_erp last for fast rebuilds during development
COPY --chown=frappe:0 apps/suryabeku_erp /home/frappe/frappe-bench/apps/suryabeku_erp

RUN set -eux; \
    mkdir -p sites; \
    rm -rf sites/assets; \
    cp -a assets sites/assets; \
    echo "{}" > sites/common_site_config.json; \
    ls -1 apps > sites/apps.txt; \
    /home/frappe/frappe-bench/env/bin/pip install --no-cache-dir -e /home/frappe/frappe-bench/apps/suryabeku_erp; \
    if [ -d /home/frappe/frappe-bench/apps/suryabeku_erp/suryabeku_erp/public ]; then \
        bench build --app suryabeku_erp; \
    fi; \
    rm -rf /home/frappe/frappe-bench/assets; \
    cp -a /home/frappe/frappe-bench/sites/assets /home/frappe/frappe-bench/assets; \
    chmod -R g=u /home/frappe/frappe-bench/apps/suryabeku_erp /home/frappe/frappe-bench/assets /home/frappe/frappe-bench/env
