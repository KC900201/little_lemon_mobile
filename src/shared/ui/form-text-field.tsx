import { useController, type Control, type FieldValues, type Path } from "react-hook-form"
import { TextField, TextFieldProps } from "./text-field"

type Props<T extends FieldValues> = Omit<TextFieldProps, "value" | "onChangeText" | "error"> & {
	control: Control<T>
	name: Path<T>
}

export function FormTextField<T extends FieldValues>({ control, name, ...rest }: Props<T>) {
	const { field, fieldState } = useController({ control, name })

	return (
		<TextField
			testID={`field-${name}`}
			{...rest}
			value={(field.value as string | undefined) ?? ""}
			onChangeText={field.onChange}
			onBlur={field.onBlur}
			error={fieldState.error?.message}
		/>
	)
}
