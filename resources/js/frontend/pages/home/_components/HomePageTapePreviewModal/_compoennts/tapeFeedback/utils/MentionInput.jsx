import React, { useDeferredValue, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMentionUsers } from './tapeCommentsApi';

function getMentionMatch(value, caretPosition) {
    const beforeCaret = value.slice(0, caretPosition);
    const match = beforeCaret.match(/(^|\s)@([^\s@]*)$/);

    if (!match) {
        return null;
    }

    return {
        query: match[2],
        start: beforeCaret.length - match[2].length - 1,
        end: caretPosition,
    };
}

export default function MentionInput({
    maxLength = 1000,
    minHeightClassName = 'min-h-24',
    onChange,
    onValueChange,
    placeholder,
    selectedUsers,
    value,
}) {
    const textareaRef = useRef(null);
    const [search, setSearch] = useState(null);
    const [mentionMatch, setMentionMatch] = useState(null);
    const deferredSearch = useDeferredValue(search);

    const mentionUsersQuery = useQuery({
        queryKey: ['mention-users', deferredSearch],
        queryFn: async () => {
            const payload = await fetchMentionUsers(deferredSearch || '');
            return Array.isArray(payload?.data) ? payload.data : [];
        },
        enabled: deferredSearch !== null,
        retry: false,
        staleTime: 30_000,
    });

    const options = useMemo(() => {
        if (search === null) {
            return [];
        }

        const users = Array.isArray(mentionUsersQuery.data) ? mentionUsersQuery.data : [];
        return users.filter((user) => !selectedUsers.some((selected) => selected.id === user.id));
    }, [mentionUsersQuery.data, search, selectedUsers]);

    const isLoading = mentionUsersQuery.isFetching;

    const syncMentionSearch = (nextValue, caretPosition) => {
        const nextMentionMatch = getMentionMatch(nextValue, caretPosition);

        setMentionMatch(nextMentionMatch);
        setSearch(nextMentionMatch ? nextMentionMatch.query : null);
    };

    const handleTextChange = (event) => {
        const nextValue = event.target.value;

        onValueChange(nextValue);
        syncMentionSearch(nextValue, event.target.selectionStart);
    };

    const addUser = (user) => {
        const currentMatch = mentionMatch;
        const nextSelectedUsers = selectedUsers.some((selected) => selected.id === user.id)
            ? selectedUsers
            : [...selectedUsers, user];
        const mentionText = `@${user.name} `;
        const nextValue = currentMatch
            ? `${value.slice(0, currentMatch.start)}${mentionText}${value.slice(currentMatch.end)}`
            : `${value}${value.endsWith(' ') || !value ? '' : ' '}${mentionText}`;
        const nextCaretPosition = currentMatch
            ? currentMatch.start + mentionText.length
            : nextValue.length;

        onChange(nextSelectedUsers);
        onValueChange(nextValue);
        setMentionMatch(null);
        setSearch(null);

        window.setTimeout(() => {
            textareaRef.current?.focus();
            textareaRef.current?.setSelectionRange(nextCaretPosition, nextCaretPosition);
        }, 0);
    };

    const removeUser = (userId) => {
        onChange(selectedUsers.filter((user) => user.id !== userId));
    };

    return (
        <div className="relative space-y-1.5">
            <textarea
                ref={textareaRef}
                className={`textarea textarea-bordered w-full resize-y py-2 text-sm leading-5 ${minHeightClassName}`}
                value={value}
                maxLength={maxLength}
                placeholder={placeholder}
                onBlur={() => window.setTimeout(() => setSearch(null), 150)}
                onChange={handleTextChange}
                onClick={(event) => syncMentionSearch(value, event.currentTarget.selectionStart)}
                onKeyUp={(event) => syncMentionSearch(value, event.currentTarget.selectionStart)}
            />
            {isLoading ? (
                <span className="loading loading-spinner loading-xs absolute right-3 top-3" />
            ) : null}

            {selectedUsers.length ? (
                <div className="flex flex-wrap gap-1">
                    {selectedUsers.map((user) => (
                        <button
                            key={user.id}
                            type="button"
                            className="badge badge-sm badge-primary badge-outline gap-1"
                            onClick={() => removeUser(user.id)}
                        >
                            @{user.name}
                            <span aria-hidden="true">x</span>
                        </button>
                    ))}
                </div>
            ) : null}

            {options.length ? (
                <div className="absolute z-20 max-h-48 w-full overflow-y-auto rounded-lg border border-base-300 bg-base-100 p-1 shadow">
                    {options.map((user) => (
                        <button
                            key={user.id}
                            type="button"
                            className="block w-full rounded-md px-2 py-1 text-left text-xs hover:bg-base-200"
                            onClick={() => addUser(user)}
                        >
                            {user.name}
                        </button>
                    ))}
                </div>
            ) : null}
        </div>
    );
}
