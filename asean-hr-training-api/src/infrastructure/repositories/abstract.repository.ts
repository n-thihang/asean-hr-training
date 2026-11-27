import { StringHelper } from '@presentations/helper/string.helper';
import { SelectQueryBuilder } from 'typeorm';

export abstract class AbstractRepository<TEntity> {
  public applySearchFilters(
    query: SelectQueryBuilder<TEntity>,
    search: Record<string, any>,
    alias?: string,
  ): SelectQueryBuilder<TEntity> {
    if (Boolean(search)) {
      for (const [key, value] of Object.entries(search)) {
        const snakeCaseKey = StringHelper.camelToSnakeCase(key);
        const queryString = StringHelper.isNullOrEmpty(alias)
          ? `${snakeCaseKey} like :${key}`
          : `${alias}.${snakeCaseKey} like :${key}`;
        query = query.andWhere(queryString, { [key]: `%${value}%` });
      }
    }
    return query;
  }

  public applyParamFilters(
    query: SelectQueryBuilder<TEntity>,
    params: Record<string, any>,
    alias?: string,
  ): SelectQueryBuilder<TEntity> {
    if (Boolean(params)) {
      for (const [key, value] of Object.entries(params)) {
        const snakeCaseKey = StringHelper.camelToSnakeCase(key);
        const queryString = StringHelper.isNullOrEmpty(alias)
          ? `${snakeCaseKey} = :${key}`
          : `${alias}.${snakeCaseKey} = :${key}`;
        query = query.andWhere(queryString, { [key]: value });
      }
    }
    return query;
  }

  public applyOrder(
    query: SelectQueryBuilder<TEntity>,
    order: Record<string, any>,
    alias?: string,
  ): SelectQueryBuilder<TEntity> {
    if (Boolean(order)) {
      for (const [field, direction] of Object.entries(order)) {
        const snakeCaseField = StringHelper.camelToSnakeCase(field);
        const queryString = StringHelper.isNullOrEmpty(alias) ? `${snakeCaseField}` : `${alias}.${snakeCaseField}`;
        query = query.addOrderBy(queryString, direction);
      }
    }
    return query;
  }
}
