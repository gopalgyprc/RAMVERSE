# Modern administrative boundaries

These files depict present-day state, Union Territory and provincial divisions for the RAMVERSE satellite map.

## India

Survey of India, State Boundary, distributed by the National Water Informatics Centre on the National Water Data Portal. The GeoJSON resource is marked **Other (Open)**. The portal permits accurate reproduction with prominent source acknowledgement. The official geospatial guidelines identify Survey of India boundary data as the standard for political maps of India.

- Dataset: https://nwdp.nwic.gov.in/dataset/state-boundary
- GeoJSON resource (updated May 1, 2025): https://nwdp.nwic.gov.in/dataset/state-boundary/resource/f039e721-132c-4a24-9e5e-07af03064b4d
- Reproduction terms: https://nwdp.nwic.gov.in/footer/copyrightPolicy
- Survey of India guidelines: https://onlinemaps.surveyofindia.gov.in/GeospatialGuidelines.aspx

RAMVERSE reprojected the source from EPSG:7755 to WGS 84 and used Mapshaper 0.8.40 to simplify the shared topology with a 125 m Douglas–Peucker threshold and `keep-shapes`. The resulting lines follow the source's territorial representation and include all 28 states and 8 Union Territories. Label points come from inside the largest polygon of each division. Label spelling and zoom thresholds are presentation metadata.

## Sri Lanka

Survey Department of Sri Lanka and UN OCHA Regional Office for Asia and the Pacific, Sri Lanka Subnational Administrative Boundaries (COD-AB), ADM1, August 2022 (v03 GeoJSON via EduSpatia). Licensed under **Creative Commons Attribution 3.0 IGO**.

- Publisher: https://data.humdata.org/dataset/cod-ab-lka
- ADM1 download: https://eduspatia.com/knowledge-centre/data-library/administrative-boundaries/sri-lanka/
- Licence: https://creativecommons.org/licenses/by/3.0/igo/

RAMVERSE used Mapshaper 0.8.40 to simplify the nine provincial polygons with a 75 m Douglas–Peucker threshold and `keep-shapes`. The Eastern Province geometry collection also contained two sub-metre line fragments, which were omitted. Label points come from inside the largest polygon of each province.

Both map assets use shared boundary linework and interior label points, rounded to five decimal places. The simplification is intended for the map's presentation scale.
